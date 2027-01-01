import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Keep the pinned stage stable while mobile browser chrome collapses.
ScrollTrigger.config({ ignoreMobileResize: true })

function waitForImage(image) {
  if (!image) return Promise.resolve()

  return new Promise((resolve) => {
    const finish = async () => {
      if (image.decode && image.naturalWidth > 0) {
        try {
          await image.decode()
        } catch {
          // Continue if decoding fails.
        }
      }
      resolve()
    }

    if (image.complete) {
      finish()
    } else {
      image.addEventListener('load', finish, { once: true })
      image.addEventListener('error', resolve, { once: true })
    }
  })
}

export function createWeddingExperienceAnimation({
  context,
  experience,
  stage,
  sceneOne,
  sceneOneBackground,
  sceneOneTextLayer,
  date,
  heading,
  flowerImage,
  templeLayer,
  templeImage,
  sceneTwo,
  sceneTwoBackground,
  couple,
  withJoy,
  names,
  invitation,
  flowerLeft,
  flowerRight,
  gradientOne,
  gradientTwo,
  flashGlow,
  flashWash,
  images,
}) {
  let disposed = false
  let intro = null
  let master = null
  let sceneTwoReveal = null
  let revealHasStarted = false
  let revealThreshold = 0.7

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  async function start() {
    await Promise.all(images.map(waitForImage))
    if (disposed) return

    context.add(() => {
      /* ---------------- INITIAL STATES ---------------- */

      gsap.set(sceneOne, { autoAlpha: 1 })
      gsap.set(sceneTwo, { autoAlpha: 0 })

      gsap.set(sceneOneBackground, {
        autoAlpha: reduceMotion ? 1 : 0,
      })

      gsap.set(sceneOneTextLayer, { autoAlpha: 1 })
      gsap.set([date, heading], {
        autoAlpha: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 80,
      })

      gsap.set(flowerImage, {
        x: reduceMotion ? 0 : -120,
        autoAlpha: 0.84,
      })

      // Preserve Scene 1's original rising entrance.
      gsap.set(templeLayer, {
        y: reduceMotion ? 0 : 180,
        autoAlpha: 1,
      })

      // CSS remains responsible for horizontal centering.
      gsap.set(templeImage, {
        scale: 1,
        yPercent: 0,
        transformOrigin: '50% 90%',
      })

      /* SCENE 2 STARTS FULLY HIDDEN */

      gsap.set(sceneTwoBackground, {
        autoAlpha: 0,
        scale: 1.025,
      })

      gsap.set(couple, {
        autoAlpha: 0,
        y: 24,
      })

      gsap.set([withJoy, names, invitation], {
        autoAlpha: 0,
        y: 18,
      })

      gsap.set([flowerLeft, flowerRight], {
        autoAlpha: 0,
        y: 18,
        scale: 0.98,
      })

      gsap.set(gradientOne, {
        autoAlpha: 0,
        y: 12,
      })

      gsap.set(gradientTwo, {
        autoAlpha: 0,
        y: 12,
      })

      gsap.set(flashGlow, {
        autoAlpha: 0,
        scale: 0.08,
        xPercent: -50,
        yPercent: -50,
      })

      gsap.set(flashWash, { autoAlpha: 0 })

      if (reduceMotion) {
        gsap.set(sceneOne, { autoAlpha: 0 })
        gsap.set(sceneTwo, { autoAlpha: 1 })
        gsap.set(sceneTwoBackground, { autoAlpha: 1, scale: 1 })
        gsap.set(
          [couple, withJoy, names, invitation],
          { autoAlpha: 1, y: 0 }
        )
        gsap.set([flowerLeft, flowerRight], {
          autoAlpha: 0.82,
          y: 0,
          scale: 1,
        })
        gsap.set([gradientOne, gradientTwo], {
          autoAlpha: 1,
          y: 0,
        })
        return
      }

      /* ---------------- SCENE 1 INITIAL ENTRANCE ---------------- */
      // This is time-based. It is not scrubbed by scrolling.

      intro = gsap.timeline()

      intro.to(
        sceneOneBackground,
        {
          autoAlpha: 1,
          duration: 2.5,
          ease: 'power1.inOut',
        },
        0
      )

      intro.to(
        [date, heading],
        {
          autoAlpha: 1,
          y: 0,
          duration: 2.8,
          ease: 'power3.out',
        },
        0
      )

      intro.to(
        flowerImage,
        {
          x: 0,
          duration: 2.5,
          ease: 'power2.out',
        },
        0
      )

      intro.to(
        templeLayer,
        {
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      /* ---------------- AUTONOMOUS SCENE 2 REVEAL ---------------- */
      // This timeline is deliberately NOT attached to ScrollTrigger.
      // Scrolling only starts it after the flash has covered Scene 1.
      // Once started, all Scene 2 elements animate together in real time.

     /* AUTONOMOUS SCENE 2 REVEAL */

sceneTwoReveal = gsap.timeline({ paused: true })

// All invitation elements begin appearing together.
// This continues independently of the user's scrolling.

sceneTwoReveal.to(
  [
    couple,
    withJoy,
    names,
    invitation,
    flowerLeft,
    flowerRight,
    gradientOne,
    gradientTwo,
  ],
  {
    autoAlpha: 1,
    y: 0,
    duration: 1.9,
    ease: 'power2.out',
  },
  0
)

// Floral decorations settle smoothly.
sceneTwoReveal.to(
  [flowerLeft, flowerRight],
  {
    scale: 1,
    duration: 1.9,
    ease: 'power2.out',
  },
  0
)
      /* ---------------- SINGLE MASTER SCROLL TIMELINE ---------------- */
      // This is the ONLY ScrollTrigger and the ONLY pinned element.
      // It controls Scene 1's approach and the flash, not Scene 2's reveal.

      master = gsap.timeline({
        scrollTrigger: {
          trigger: experience,
          start: 'top top',
          end: () => `+=${Math.round(stage.clientHeight * 3.6)}`,
          pin: stage,
          pinSpacing: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!sceneTwoReveal) return

            if (self.progress >= revealThreshold && !revealHasStarted) {
              revealHasStarted = true
              sceneTwoReveal.play()
            } else if (
              self.progress < revealThreshold && revealHasStarted
            ) {
              revealHasStarted = false
              sceneTwoReveal.reverse()
            }
          },
        },
      })

      // 1. Fade Scene 1's text and decorative florals.
      master.to(
        sceneOneTextLayer,
        {
          autoAlpha: 0,
          duration: 0.12,
          ease: 'power1.out',
        },
        0
      )

      master.to(
        flowerImage,
        {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power1.out',
        },
        0
      )

      // 2. Continue the temple zoom toward the central entrance.
      master.to(
        templeImage,
        {
          scale: 5.2,
          yPercent: -45,
          transformOrigin: '50% 90%',
          duration: 1.55,
          ease: 'none',
        },
        0.02
      )

      // 3. Golden light grows from the temple doorway.
      master.to(
        flashGlow,
        {
          autoAlpha: 1,
          scale: 8.5,
          duration: 0.42,
          ease: 'power2.in',
        },
        1.32
      )

      // 4. White-gold flash covers the complete stage.
      master.to(
        flashWash,
        {
          autoAlpha: 1,
          duration: 0.18,
          ease: 'power1.out',
        },
        1.70
      )

      // 5. Switch scenes while the screen is fully covered by the flash.
      master.to(
        sceneTwo,
        {
          autoAlpha: 1,
          duration: 0.01,
          ease: 'none',
        },
        1.90
      )

      master.to(
        sceneOne,
        {
          autoAlpha: 0,
          duration: 0.01,
          ease: 'none',
        },
        1.90
      )

      // Reveal the Scene 2 background underneath the flash.
      master.to(
        sceneTwoBackground,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.01,
          ease: 'none',
        },
        1.90
      )

      // The flash clears as part of the transition. Only after it clears
      // does the independent component reveal timeline begin.
      master.to(
        flashWash,
        {
          autoAlpha: 0,
          duration: 0.34,
          ease: 'power1.out',
        },
        1.90
      )

      master.to(
        flashGlow,
        {
          autoAlpha: 0,
          duration: 0.16,
          ease: 'power1.out',
        },
        1.88
      )

      // This is where the independent Scene 2 reveal is allowed to start.
      master.addLabel('sceneTwoReady', 2.25)

      // Hold the pinned stage after the flash. The invitation reveal runs
      // independently even when the user stops scrolling.
      master.to({}, { duration: 0.75 }, 'sceneTwoReady')

      revealThreshold =
        master.labels.sceneTwoReady / master.duration()

      requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh()
      })
    })
  }

  start().catch((error) => {
    console.error('Wedding experience animation error:', error)
  })

  return () => {
    disposed = true

    intro?.kill()

    if (master) {
      master.scrollTrigger?.kill()
      master.kill()
    }

    sceneTwoReveal?.kill()

    intro = null
    master = null
    sceneTwoReveal = null
  }
}
