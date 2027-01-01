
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
  textLayer,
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

      // Parent remains visible during initial entrance.
      gsap.set(textLayer, {
        autoAlpha: 1,
      })

      // Individual text elements animate independently.
      gsap.set([date, heading], {
        autoAlpha: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 80,
      })

      gsap.set(flowerImage, {
        x: reduceMotion ? 0 : -120,
        autoAlpha: 0.84,
      })

      // Original temple entrance movement.
      gsap.set(templeLayer, {
        y: reduceMotion ? 0 : 180,
        autoAlpha: 1,
      })

      // Original temple position and scale.
      gsap.set(templeImage, {
        scale: 1,
        yPercent: 0,
        transformOrigin: '50% 90%',
      })

      if (reduceMotion) return

      /* INITIAL ENTRANCE ANIMATION */

      entrance = gsap.timeline()

      // Background fade.
      entrance.to(
        background,
        {
          autoAlpha: 1,
          duration: 2.5,
          ease: 'power1.inOut',
        },
        0
      )

      // Date and heading fade in and move upward.
      entrance.to(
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
      entrance.to(
        flowerImage,
        {
          x: 0,
          duration: 2.5,
          ease: 'power2.out',
        },
        0
      )

      // Temple rises into its original position.
      entrance.to(
        templeLayer,
        {
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      /* SCROLL-DRIVEN ANIMATION */

      zoom = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: 'top top',

          end: () =>
            `+=${Math.round(window.innerHeight * 3)}`,

          pin: scene,
          pinSpacing: true,

          scrub: 0.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // TEXT FADES OUT DURING THE FIRST 4% OF SCROLL.
      // This controls the wrapper, not its individual children.

      zoom.to(
        textLayer,
        {
          autoAlpha: 0,
          duration: 0.04,
          ease: 'power1.out',
        },
        0
      )

      // FLORALS FADE OUT.

      zoom.to(
        flowerImage,
        {
          autoAlpha: 0,
          duration: 0.08,
          ease: 'power1.out',
        },
        0
      )

      // TEMPLE ZOOMS AND MOVES UPWARD.

      zoom.to(
        templeImage,
        {
          scale: 5.2,
          yPercent: -45,
          transformOrigin: '50% 90%',
          duration: 1,
          ease: 'none',
        },
        0
      )

      // Refresh after images and layout are ready.
      requestAnimationFrame(() => {
        if (!disposed) {
          ScrollTrigger.refresh()
        }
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
