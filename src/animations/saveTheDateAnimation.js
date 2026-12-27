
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
          // Continue if image decoding fails.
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
      // Initial states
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
       * IMPORTANT:
       * Do not set xPercent here.
       * CSS is responsible for horizontal centering.
       * GSAP only controls vertical movement and scale.
       */
      gsap.set(templeImage, {
        scale: 1,
        yPercent: 0,
        transformOrigin: '50% 90%',
      })

      if (reduceMotion) return

      // SCROLL ZOOM
      zoom = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 3)}`,
          pin: scene,
          pinSpacing: true,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      zoom.to(templeImage, {
        scale: 5.2,
        yPercent: -45,
        ease: 'none',
      })

      // ENTRANCE ANIMATION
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
