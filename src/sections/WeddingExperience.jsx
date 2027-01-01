import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { createWeddingExperienceAnimation } from '../animations/weddingExperienceAnimation.js'
import './WeddingExperience.css'

const sceneOneAssets = {
  background: '/assets/temple%20screens-01.png',
  florals: '/assets/temple%20screens-02.png',
  date: '/assets/temple%20screens-03.png',
  heading: '/assets/temple%20screens-04.png',
  temple: '/assets/temple%20screens-05.png',
}

const sceneTwoAssets = {
  couple: '/assets/scene2/couple%20screen-01.png',
  background: '/assets/scene2/couple%20screen-02.png',
  names: '/assets/scene2/couple%20screen-03.png',
  withJoy: '/assets/scene2/couple%20screen-04.png',
  invitation: '/assets/scene2/couple%20screen-05.png',
  gradientOne: '/assets/scene2/couple%20screen-06.png',
  gradientTwo: '/assets/scene2/couple%20screen-07.png',
  flowerLeft: '/assets/scene2/couple%20screen-08.png',
  flowerRight: '/assets/scene2/couple%20screen-09.png',
}

export default function WeddingExperience() {
  const experienceRef = useRef(null)
  const stageRef = useRef(null)

  // Scene 1 refs
  const sceneOneRef = useRef(null)
  const sceneOneBackgroundRef = useRef(null)
  const sceneOneTextLayerRef = useRef(null)
  const dateRef = useRef(null)
  const headingRef = useRef(null)
  const headingImageRef = useRef(null)
  const flowerImageRef = useRef(null)
  const templeLayerRef = useRef(null)
  const templeImageRef = useRef(null)

  // Scene 2 refs
  const sceneTwoRef = useRef(null)
  const sceneTwoBackgroundRef = useRef(null)
  const coupleRef = useRef(null)
  const withJoyRef = useRef(null)
  const namesRef = useRef(null)
  const invitationRef = useRef(null)
  const flowerLeftRef = useRef(null)
  const flowerRightRef = useRef(null)
  const gradientOneRef = useRef(null)
  const gradientTwoRef = useRef(null)

  // Shared transition refs
  const flashGlowRef = useRef(null)
  const flashWashRef = useRef(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {}, experienceRef)

    const stopAnimation = createWeddingExperienceAnimation({
      context,
      experience: experienceRef.current,
      stage: stageRef.current,

      sceneOne: sceneOneRef.current,
      sceneOneBackground: sceneOneBackgroundRef.current,
      sceneOneTextLayer: sceneOneTextLayerRef.current,
      date: dateRef.current,
      heading: headingRef.current,
      flowerImage: flowerImageRef.current,
      templeLayer: templeLayerRef.current,
      templeImage: templeImageRef.current,

      sceneTwo: sceneTwoRef.current,
      sceneTwoBackground: sceneTwoBackgroundRef.current,
      couple: coupleRef.current,
      withJoy: withJoyRef.current,
      names: namesRef.current,
      invitation: invitationRef.current,
      flowerLeft: flowerLeftRef.current,
      flowerRight: flowerRightRef.current,
      gradientOne: gradientOneRef.current,
      gradientTwo: gradientTwoRef.current,

      flashGlow: flashGlowRef.current,
      flashWash: flashWashRef.current,

      images: [
        sceneOneBackgroundRef.current,
        dateRef.current,
        headingImageRef.current,
        flowerImageRef.current,
        templeImageRef.current,
        sceneTwoBackgroundRef.current,
        coupleRef.current,
        withJoyRef.current,
        namesRef.current,
        invitationRef.current,
        flowerLeftRef.current,
        flowerRightRef.current,
        gradientOneRef.current,
        gradientTwoRef.current,
      ],
    })

    return () => {
      stopAnimation()
      context.revert()
    }
  }, [])

  return (
    <section
      className="wedding-experience"
      ref={experienceRef}
      aria-label="Leela and Venkat wedding invitation"
    >
      <div
        className="wedding-experience__stage"
        ref={stageRef}
      >
        {/* ================= SCENE 1: SAVE THE DATE ================= */}

        <section
          className="save-the-date"
          ref={sceneOneRef}
          aria-label="Save the date"
        >
          <div className="save-the-date__artboard">
            <img
              className="save-the-date__background"
              src={sceneOneAssets.background}
              width="4723"
              height="8711"
              alt=""
              aria-hidden="true"
              ref={sceneOneBackgroundRef}
              fetchPriority="high"
            />

            <div
              className="save-the-date__text-layer"
              ref={sceneOneTextLayerRef}
            >
              <img
                className="save-the-date__date"
                src={sceneOneAssets.date}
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
                  src={sceneOneAssets.heading}
                  width="2410"
                  height="944"
                  alt=""
                  aria-hidden="true"
                  ref={headingImageRef}
                />
                <span>Save the Date — Scroll to know more</span>
              </h1>
            </div>

            <div
              className="save-the-date__flower-layer"
              aria-hidden="true"
            >
              <img
                className="save-the-date__florals"
                src={sceneOneAssets.florals}
                width="7388"
                height="3815"
                alt=""
                ref={flowerImageRef}
              />
            </div>

            <div
              className="save-the-date__temple-layer"
              ref={templeLayerRef}
            >
              <img
                className="save-the-date__temple"
                src={sceneOneAssets.temple}
                width="6184"
                height="6639"
                alt="Traditional South Indian temple"
                ref={templeImageRef}
              />
            </div>
          </div>
        </section>

        {/* ================= SCENE 2: INVITATION ================= */}

        <section
          className="scene-two"
          ref={sceneTwoRef}
          aria-label="Leela and Venkat invitation"
        >
          <div className="scene-two__artboard">
            <img
              className="scene-two__background"
              src={sceneTwoAssets.background}
              width="5326"
              height="9583"
              alt=""
              aria-hidden="true"
              ref={sceneTwoBackgroundRef}
            />

            <img
              className="scene-two__couple"
              src={sceneTwoAssets.couple}
              width="3960"
              height="5479"
              alt="Illustration of Leela and Venkat"
              ref={coupleRef}
            />

            <img
              className="scene-two__flower scene-two__flower--left"
              src={sceneTwoAssets.flowerLeft}
              width="4792"
              height="3928"
              alt=""
              aria-hidden="true"
              ref={flowerLeftRef}
            />

            <img
              className="scene-two__flower scene-two__flower--right"
              src={sceneTwoAssets.flowerRight}
              width="5067"
              height="4190"
              alt=""
              aria-hidden="true"
              ref={flowerRightRef}
            />

            <img
              className="scene-two__gradient scene-two__gradient--one"
              src={sceneTwoAssets.gradientOne}
              width="5377"
              height="2792"
              alt=""
              aria-hidden="true"
              ref={gradientOneRef}
            />

            <img
              className="scene-two__gradient scene-two__gradient--two"
              src={sceneTwoAssets.gradientTwo}
              width="5378"
              height="2792"
              alt=""
              aria-hidden="true"
              ref={gradientTwoRef}
            />

            <img
              className="scene-two__with-joy"
              src={sceneTwoAssets.withJoy}
              width="1045"
              height="195"
              alt="With great joy,"
              ref={withJoyRef}
            />

            <img
              className="scene-two__names"
              src={sceneTwoAssets.names}
              width="1277"
              height="1710"
              alt="Leela and Venkat"
              ref={namesRef}
            />

            <img
              className="scene-two__invitation"
              src={sceneTwoAssets.invitation}
              width="2965"
              height="346"
              alt="We cordially invite you to witness and celebrate the beginning of our forever."
              ref={invitationRef}
            />
          </div>
        </section>

        {/* ================= TEMPLE ENTRANCE FLASH ================= */}

        <div
          className="wedding-experience__flash-glow"
          ref={flashGlowRef}
          aria-hidden="true"
        />

        <div
          className="wedding-experience__flash-wash"
          ref={flashWashRef}
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
