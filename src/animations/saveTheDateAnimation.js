import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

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

export function createSaveTheDateAnimation({
  context,
  scene,
  images,
  background,
  date,
  heading,
  flowerImage,
  templeLayer,
  templeImage,
}) {
  let disposed = false
  let entrance = null
  let zoom = null

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  async function startAnimation() {
    await Promise.all(images.map(waitForImage))

    if (disposed) return

    context.add(() => {
      /* INITIAL STATES */

      gsap.set(background, {
        autoAlpha: reduceMotion ? 1 : 0,
      })

      gsap.set([date, heading], {
        autoAlpha: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 80,
      })

      gsap.set(flowerImage, {
        x: reduceMotion ? 0 : -120,
        autoAlpha: 0.84,
      })

      gsap.set(templeLayer, {
        y: reduceMotion ? 0 : 180,
        autoAlpha: 1,
      })

      /*
       * Do not set x or xPercent here.
       * CSS handles the temple's horizontal centering.
       */

      gsap.set(templeImage, {
        scale: 1,
        yPercent: 0,
        transformOrigin: '50% 90%',
      })

      if (reduceMotion) return

      /* SCROLL-DRIVEN TEMPLE ZOOM */

      zoom = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: 'top top',

          // Scroll distance is based on the actual scene height.
          end: () => `+=${Math.round(scene.clientHeight * 3)}`,

          pin: scene,
          pinSpacing: true,

          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      zoom.to(templeImage, {
        scale: 5.2,
        yPercent: -45,
        ease: 'none',
      })

      /* INITIAL ENTRANCE ANIMATION */

      entrance = gsap.timeline()

      entrance.to(
        background,
        {
          autoAlpha: 1,
          duration: 2.5,
          ease: 'power1.inOut',
        },
        0
      )

      entrance.to(
        date,
        {
          autoAlpha: 1,
          y: 0,
          duration: 4.5,
          ease: 'power3.out',
        },
        0
      )

      entrance.to(
        heading,
        {
          autoAlpha: 1,
          y: 0,
          duration: 4.5,
          ease: 'power3.out',
        },
        0
      )

      entrance.to(
        flowerImage,
        {
          x: 0,
          duration: 2.5,
          ease: 'power2.out',
        },
        0
      )

      entrance.to(
        templeLayer,
        {
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      // Recalculate after the browser has laid out the pinned scene.
      requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh()
      })
    })
  }

  startAnimation().catch((error) => {
    console.error('Save the Date animation error:', error)
  })

  return () => {
    disposed = true

    entrance?.kill()

    if (zoom) {
      zoom.scrollTrigger?.kill()
      zoom.kill()
    }

    entrance = null
    zoom = null
  }
}