
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function waitForImage(image) {
  return new Promise((resolve) => {
    if (!image) return resolve()

    const finish = async () => {
      if (image.naturalWidth === 0) {
        console.warn('Image failed to load:', image.src)
        return resolve()
      }

      try {
        await image.decode?.()
      } catch (error) {
        console.warn('Image decode warning:', error)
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
}) {
  let disposed = false
  let entrance = null
  let zoom = null

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  context.add(() => {
    gsap.set(background, {
      clearProps: 'opacity,visibility,transform',
    })

    gsap.set([date, heading, flowerImage, templeLayer], {
      autoAlpha: 0,
    })
  })

  async function startAnimation() {
    await Promise.all(images.map(waitForImage))

    if (disposed) return

    context.add(() => {
      // INTRO ANIMATION
      entrance = gsap.timeline({
        onComplete: () => {
          gsap.set(
            [date, heading, flowerImage],
            { clearProps: 'willChange' }
          )
        },
      })

      // Date
      entrance.fromTo(
        date,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 4,
          ease: 'power1.inOut',
        },
        0
      )

      // Heading
      entrance.fromTo(
        heading,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: 4,
          ease: 'power1.inOut',
        },
        0
      )

      // Flowers slide horizontally
      entrance.fromTo(
        flowerImage,
        {
          autoAlpha: 0.84,
          x: -120,
        },
        {
          autoAlpha: 0.84,
          x: 0,
          duration: 2.5,
          ease: 'power2.out',
        },
        0
      )

      // Temple slides upward
      entrance.fromTo(
        templeLayer,
        {
          autoAlpha: 0,
          y: 180,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 3.5,
          ease: 'power3.out',
        },
        0
      )

      // SCROLL ANIMATION: Zoom into the temple entrance
      zoom = gsap.timeline({
        scrollTrigger: {
          trigger: scene,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.5}`,
          pin: scene,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      zoom.to(templeLayer, {
        scale: 5.2,
        yPercent: -55,
        transformOrigin: '50% 90%',
        ease: 'none',
      })
    })
  }

  startAnimation().catch((error) => {
    console.error('Save the Date animation error:', error)
  })

  return () => {
    disposed = true
    entrance?.kill()
    zoom?.scrollTrigger?.kill()
    zoom?.kill()
    entrance = null
    zoom = null
  }
}
