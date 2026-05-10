'use client';

// Force dynamic (server-side) rendering for every request
export const dynamic = "force-dynamic";
// Alternatively, you can disable ISR by setting revalidate to 0
export const revalidate = 0;

import React, { useEffect, useState } from "react";
// Import the hook normally since next/dynamic only works for components:
import dynamicImport from "next/dynamic";
// Dynamically import your components with ssr: false:
const HeroBanner = dynamicImport(() => import("./landingPage/HeroBanner"), { ssr: false });
const LockedScrollParagraph = dynamicImport(() => import("./landingPage/LockedScrollParagraph"), { ssr: false });
const WavySection = dynamicImport(() => import("./Components/WavySection"), { ssr: false });
const WhatWeDoSection = dynamicImport(() => import("./landingPage/WhatWeDoSection"), { ssr: false });
const Preloader = dynamicImport(() => import("./Components/Preloader/Preloader"), { ssr: false });
const BottomFooter = dynamicImport(() => import("../app/Components/BottomFooter/BottomFooter"), { ssr: false });
const Menubar = dynamicImport(() => import("../app/Components/Menubar"), { ssr: false });
const WaveAnimation = dynamicImport(() => import("./Components/waveanimation/WaveAnimation"), { ssr: false });
const User = dynamicImport(() => import("./landingPage/users/user"), { ssr: false });

import CallbackForm from '../app/Components/CallbackForm';
// Import CSS normally:
import "./page.module.css";
import styles from "./page.module.css";

const text = `Wottl is your partner in growth. We craft bold 
strategies, creative campaigns and measurable results that make brands thrive online. From startups to industry leaders, we work with those who aim to lead.`;

const Home = () => {
  // Use the hook normally:
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true); 
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [showMenubar, setShowMenubar] = useState(isMobile);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [isMenubarDark, setIsMenubarDark] = useState(false);


  const paragraphStyles = isMobile? {
    fontFamily: "Gabarito",
    fontSize: "clamp(1.5rem, 4vw, 5.375rem)",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.2",
    letterSpacing: "-0.77px",
    textAlign: "center",
    maxWidth: "92vw",
    padding: '0px'
  }: {
    fontFamily: "Gabarito",
    fontSize: "clamp(1.5rem, 4vw, 5.375rem)",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.2",
    letterSpacing: "-0.77px",
    textAlign: "center",
    maxWidth: "80vw",
    padding: '0px'
  }
 


  // Detect mobile widths
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // 5vh is 5% of the viewport height.
      const threshold = window.innerHeight * 0.01;
      if (window.scrollY > threshold) {
        setIsScrolled(true);
        setShowLogo(true);
      } else {
        setIsScrolled(false);
        setShowLogo(false);
      }
    };

    const darkThreshold1 = window.innerHeight * 0.8;
    const darkThreshold2 = window.innerHeight * 2;
    if (window.scrollY > darkThreshold1) {
      setIsMenubarDark(true);
    } else if (window.scrollY > darkThreshold2) {
      setIsMenubarDark(false);
    } else {
      setIsMenubarDark(false);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

useEffect(() => {
  if (isMobile) {
    setShowMenubar(true); // Initially hide menu bar
  } else {
    setShowMenubar(!isLoading);
  }
}, [isLoading, isMobile]);

  return (
    <>
      {/* Preloader for non-mobile screens */}
      <div className={isLoading ? styles.landingContainer : styles.landingContainerHidden}>
        <Preloader onFinish={() => setIsLoading(false)} />
      </div>

      {/* Main content */}
      <div className={isLoading ? styles.landingContainerHidden : styles.landingContainer}>
        <div>
          {showMenubar && (
            <Menubar
              isShrunk={isScrolled}
              showLogo={showLogo}
              setShowCallbackForm={setShowCallbackForm}
              hiddenIndex={0}
            />
          )}

          <div style={{ height: "100vh" }}>
            <HeroBanner noLogo={isScrolled} hidelogo={!isScrolled} />
            <WaveAnimation />
          </div>

          <div className={styles.lockedScrollParagraphBg}>
            <WavySection color="#F4F4F4">WHO WE ARE</WavySection>
            <div className={styles.lockedScrollParagraphPadding}>
                <LockedScrollParagraph
                    text={text}
                    style={paragraphStyles}
                    threshold={0.7}
                    rootMargin={"-10% 0px -25% 0px"}
                />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: "vh 0",
              position: "sticky",
            }}
          >
            <img
              src="/border-wave.png"
              alt="Decorative Wave"
              style={{
                width: "100vw",
                maxWidth: "100vw",
                height: "auto",
                marginTop: "-5px",
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
              justifyContent: "space-around",
              marginTop: "200px",
            }}
          >
            <WavySection color="#CE523A">WHAT WE DO</WavySection>
          </div>
          <WhatWeDoSection />
          <User />
          {showCallbackForm && <CallbackForm setCallbackForm={setShowCallbackForm} />}
          <BottomFooter setShowCallbackForm={setShowCallbackForm}/>
        </div>
      </div>
    </>
  );
};

export default Home;
