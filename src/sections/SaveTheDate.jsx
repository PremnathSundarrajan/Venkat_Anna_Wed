
import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { createSaveTheDateAnimation } from '../animations/saveTheDateAnimation.js'
import './SaveTheDate.css'

const assets = {
  background: '/assets/temple%20screens-01.png',
  florals: '/assets/temple%20screens-02.png',
  date: '/assets/temple%20screens-03.png',
  heading: '/assets/temple%20screens-04.png',
  temple: '/assets/temple%20screens-05.png',
}

export default function SaveTheDate() {
  const sceneRef = useRef(null)

  const backgroundRef = useRef(null)

  const textLayerRef = useRef(null)
  const dateRef = useRef(null)
  const headingRef = useRef(null)
  const headingImageRef = useRef(null)

  const flowerImageRef = useRef(null)

  const templeLayerRef = useRef(null)
  const templeImageRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {}, sceneRef)

    const stopAnimation = createSaveTheDateAnimation({
      context,
      scene: sceneRef.current,

      images: [
        backgroundRef.current,
        dateRef.current,
        headingImageRef.current,
        flowerImageRef.current,
        templeImageRef.current,
      ],

      background: backgroundRef.current,

      textLayer: textLayerRef.current,
      date: dateRef.current,
      heading: headingRef.current,

      flowerImage: flowerImageRef.current,

      templeLayer: templeLayerRef.current,
      templeImage: templeImageRef.current,
    })

    return () => {
      stopAnimation()
      context.revert()
    }
  }, [])

  return (
    <section
      className="save-the-date"
      ref={sceneRef}
      aria-label="Leela and Venkat wedding invitation: Save the Date"
    >
      <div className="save-the-date__artboard">

        {/* BACKGROUND */}

        <img
          className="save-the-date__background"
          src={assets.background}
          width="4723"
          height="8711"
          alt=""
          aria-hidden="true"
          ref={backgroundRef}
          fetchPriority="high"
        />

        {/* TEXT LAYER */}

        <div
          className="save-the-date__text-layer"
          ref={textLayerRef}
        >
          <img
            className="save-the-date__date"
            src={assets.date}
            width="2551"
            height="864"
            alt="18 February 2027"
            ref={dateRef}
          />

          <h1
            className="save-the-date__heading"
            ref={headingRef}
          >
            <img
              className="save-the-date__heading-image"
              src={assets.heading}
              width="2410"
              height="944"
              alt=""
              aria-hidden="true"
              ref={headingImageRef}
            />

            <span>
              Save the Date — Scroll to know more
            </span>
          </h1>
        </div>

        {/* FLORALS */}

        <div
          className="save-the-date__flower-layer"
          aria-hidden="true"
        >
          <img
            className="save-the-date__florals"
            src={assets.florals}
            width="7388"
            height="3815"
            alt=""
            ref={flowerImageRef}
          />
        </div>

        {/* TEMPLE */}

        <div
          className="save-the-date__temple-layer"
          ref={templeLayerRef}
        >
          <img
            className="save-the-date__temple"
            src={assets.temple}
            width="6184"
            height="6639"
            alt="Traditional South Indian temple"
            ref={templeImageRef}
          />
        </div>

      </div>
    </section>
  )
}
