
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.config({
  ignoreMobileResize: true,
})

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

  // SCENE 1
  sceneOne,
  sceneOneBackground,
  sceneOneTextLayer,
  date,
  heading,
  flowerImage,
  templeLayer,
  templeImage,

  // SCENE 2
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

  // FLASH
  flashGlow,
  flashWash,

  images,
}) {
  let disposed = false

  let intro = null
  let master = null
  let sceneTwoReveal = null

  let revealStarted = false

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  async function start() {
    await Promise.all(images.map(waitForImage))

    if (disposed) return

    context.add(() => {

      /* =====================================
         1. INITIAL STATES
      ===================================== */

      gsap.set(sceneOne, {
        autoAlpha: 1,
      })

      gsap.set(sceneTwo, {
        autoAlpha: 0,
      })

      // Scene 1 background.

      gsap.set(sceneOneBackground, {
        autoAlpha: reduceMotion ? 1 : 0,
      })

      // Scene 1 text wrapper.

      gsap.set(sceneOneTextLayer, {
        autoAlpha: 1,
      })

      // Scene 1 date and heading.

      gsap.set([date, heading], {
        autoAlpha: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 80,
      })

      // Scene 1 florals.

      gsap.set(flowerImage, {
        x: reduceMotion ? 0 : -120,
        autoAlpha: 0.84,
      })

      // Scene 1 temple entrance.

      gsap.set(templeLayer, {
        y: reduceMotion ? 0 : 180,
        autoAlpha: 1,
      })

      gsap.set(templeImage, {
        scale: 1,
        yPercent: 0,
        transformOrigin: '50% 90%',
      })

      // Scene 2 background.

      gsap.set(sceneTwoBackground, {
        autoAlpha: 0,
        scale: 1.04,
      })

      // Scene 2 couple.

      gsap.set(couple, {
        autoAlpha: 0,
        y: 80,
      })

      // Scene 2 text.

      gsap.set(
        [withJoy, names, invitation],
        {
          autoAlpha: 0,
          y: 80,
        }
      )

      // Scene 2 flowers.

      gsap.set(
        [flowerLeft, flowerRight],
        {
          autoAlpha: 0,
          y: 55,
          scale: 0.94,
        }
      )

      // Scene 2 gradients.

      gsap.set(
        [gradientOne, gradientTwo],
        {
          autoAlpha: 0,
          y: 35,
        }
      )

      // Flash.

      gsap.set(flashGlow, {
        autoAlpha: 0,
        scale: 0.08,
      })

      gsap.set(flashWash, {
        autoAlpha: 0,
      })


      /* =====================================
         2. REDUCED MOTION
      ===================================== */

      if (reduceMotion) {
        gsap.set(sceneOne, {
          autoAlpha: 0,
        })

        gsap.set(sceneTwo, {
          autoAlpha: 1,
        })

        gsap.set(sceneTwoBackground, {
          autoAlpha: 1,
          scale: 1,
        })

        gsap.set(
          [
            couple,
            withJoy,
            names,
            invitation,
          ],
          {
            autoAlpha: 1,
            y: 0,
          }
        )

        gsap.set(
          [flowerLeft, flowerRight],
          {
            autoAlpha: 0.82,
            y: 0,
            scale: 1,
          }
        )

        gsap.set(
          [gradientOne, gradientTwo],
          {
            autoAlpha: 0.8,
            y: 0,
          }
        )

        return
      }


      /* =====================================
         3. SCENE 1 INITIAL ENTRANCE
      ===================================== */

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

      // Date and heading fade in and move upward.

      intro.to(
        [date, heading],
        {
          autoAlpha: 1,
          y: 0,
          duration: 4.5,
          ease: 'power3.out',
        },
        0
      )

      // Florals slide into position.

      intro.to(
        flowerImage,
        {
          x: 0,
          duration: 2.5,
          ease: 'power2.out',
        },
        0
      )

      // Temple rises into position.

      intro.to(
        templeLayer,
        {
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )


      /* =====================================
         4. SCENE 2 AUTONOMOUS REVEAL
      ===================================== */

      // IMPORTANT:
      // This timeline is independent of ScrollTrigger.
      // Once started, it completes even if the user
      // stops scrolling.

      sceneTwoReveal = gsap.timeline({
        paused: true,
      })

      // Couple rises into view.

      sceneTwoReveal.to(
        couple,
        {
          autoAlpha: 1,
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      // All invitation text starts together.
      // Same fade-up style as Scene 1.

      sceneTwoReveal.to(
        [withJoy, names, invitation],
        {
          autoAlpha: 1,
          y: 0,
          duration: 4.5,
          ease: 'power3.out',
        },
        0
      )

      // Flowers rise and settle.

      sceneTwoReveal.to(
        [flowerLeft, flowerRight],
        {
          autoAlpha: 0.82,
          y: 0,
          scale: 1,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      // Cream gradients blend into the flowers.

      sceneTwoReveal.to(
        gradientOne,
        {
          autoAlpha: 0.95,
          y: 0,
          duration: 3,
          ease: 'power2.out',
        },
        0
      )

      sceneTwoReveal.to(
        gradientTwo,
        {
          autoAlpha: 0.58,
          y: 0,
          duration: 3.5,
          ease: 'power2.out',
        },
        0
      )


      /* =====================================
         5. MASTER SCROLL TIMELINE
      ===================================== */

      const revealStartTime = 1.8

      master = gsap.timeline({
        scrollTrigger: {
          trigger: experience,
          start: 'top top',

          end: () =>
            `+=${Math.round(stage.clientHeight * 5.2)}`,

          pin: stage,
          pinSpacing: true,

          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })


      /* =====================================
         PHASE 1: SCENE 1 TEXT DISAPPEARS
      ===================================== */

      master.to(
        sceneOneTextLayer,
        {
          autoAlpha: 0,
          duration: 0.18,
          ease: 'power1.out',
        },
        0
      )

      master.to(
        flowerImage,
        {
          autoAlpha: 0,
          duration: 0.25,
          ease: 'power1.out',
        },
        0
      )


      /* =====================================
         PHASE 2: TEMPLE ZOOMS INTO ENTRANCE
      ===================================== */

master.to(
  templeImage,
  {
    scale: 5.2,

    // Move the temple slightly lower on mobile
    // so its bottom fills the viewport.
    yPercent: () =>
      window.matchMedia('(max-width: 480px)').matches
        ? -35
        : -45,

    transformOrigin: '50% 90%',
    duration: 1.5,
    ease: 'none',
  },
  0.05
)

      /* =====================================
         PHASE 3: GOLDEN FLASH
      ===================================== */

      master.to(
        flashGlow,
        {
          autoAlpha: 1,
          scale: 8.5,
          duration: 0.45,
          ease: 'power2.in',
        },
        1.30
      )

      master.to(
        flashWash,
        {
          autoAlpha: 1,
          duration: 0.18,
          ease: 'power1.out',
        },
        1.58
      )


      /* =====================================
         PHASE 4: SWITCH TO SCENE 2
      ===================================== */

      // This happens while the flash covers the screen.

      master.to(
        sceneTwo,
        {
          autoAlpha: 1,
          duration: 0.05,
          ease: 'none',
        },
        1.72
      )

      master.to(
        sceneOne,
        {
          autoAlpha: 0,
          duration: 0.05,
          ease: 'none',
        },
        1.72
      )

      // Reveal Scene 2 background behind the flash.

      master.to(
        sceneTwoBackground,
        {
          autoAlpha: 1,
          scale: 1,
          duration: 0.5,
          ease: 'power2.out',
        },
        1.73
      )

      // Flash clears and exposes Scene 2.

      master.to(
        flashWash,
        {
          autoAlpha: 0,
          duration: 0.55,
          ease: 'power1.out',
        },
        1.80
      )

      master.to(
        flashGlow,
        {
          autoAlpha: 0,
          scale: 10,
          duration: 0.55,
          ease: 'power1.out',
        },
        1.78
      )


      /* =====================================
         PHASE 5: WAIT FOR FLASH TO FINISH
      ===================================== */

      // The reveal is started by master.onUpdate
      // when the playhead crosses revealStartTime.
      //
      // The reveal itself is NOT added to master.
      // Therefore scrolling cannot slow it down.

      master.to(
        {},
        {
          duration: 2.45,
        },
        revealStartTime
      )


      /* =====================================
         6. START / RESET AUTONOMOUS REVEAL
      ===================================== */

      master.eventCallback('onUpdate', () => {
        if (!master || disposed) return

        const currentTime = master.time()

        // Start immediately after the flash is gone.

        if (
          currentTime >= revealStartTime &&
          !revealStarted
        ) {
          revealStarted = true

          sceneTwoReveal.play(0)
        }

        // When scrolling back before the flash transition,
        // reset Scene 2 so the forward transition can replay.

        if (
          currentTime < revealStartTime &&
          revealStarted
        ) {
          revealStarted = false

          sceneTwoReveal.pause(0)
        }
      })


      /* =====================================
         7. FINAL INVITATION HOLD
      ===================================== */

      // Keeps the master timeline long enough for
      // the user to view the fully revealed invitation.

      master.to(
        {},
        {
          duration: 1.0,
        },
        4.8
      )


      /* =====================================
         8. REFRESH
      ===================================== */

      requestAnimationFrame(() => {
        if (!disposed) {
          ScrollTrigger.refresh()
        }
      })
    })
  }

  start().catch((error) => {
    console.error(
      'Wedding experience animation error:',
      error
    )
  })

  return () => {
    disposed = true

    intro?.kill()

    sceneTwoReveal?.kill()

    if (master) {
      master.scrollTrigger?.kill()
      master.kill()
    }

    intro = null
    sceneTwoReveal = null
    master = null
  }
}
