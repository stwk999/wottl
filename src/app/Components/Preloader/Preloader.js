"use client";

import React, { useEffect, useRef, useState } from 'react';
import '@lottiefiles/lottie-player'; // Dynamically loads Lottie web component
import styles from './Preloader.module.css';

const Preloader = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [animationSrc, setAnimationSrc] = useState("");
  const lottieRef = useRef(null);

  useEffect(() => {
    // 1) Check sessionStorage to see if the preloader was already played this session
    const hasSeenPreloader = sessionStorage.getItem("hasSeenPreloader");
    if (hasSeenPreloader) {
      // If yes, skip showing it and immediately call onFinish (if provided)
      setIsVisible(false);
      if (onFinish) onFinish();
      return;
    }

    // Otherwise, user hasn't seen the preloader yet
    // We'll let isVisible remain true and set up everything below
  }, [onFinish]);

  useEffect(() => {
    // 2) If the preloader is invisible (already shown or skipped), we do nothing
    if (!isVisible) return;

    // Decide which animation to show based on screen size
    const updateAnimationSrc = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      setAnimationSrc(isMobile ? "/vertical.json" : "/preloader1.json");
    };
    updateAnimationSrc();

    window.addEventListener("resize", updateAnimationSrc);

    return () => {
      window.removeEventListener("resize", updateAnimationSrc);
    };
  }, [isVisible, onFinish]);

  useEffect(() => {
    // 3) Once we’ve chosen an animationSrc, attach the Lottie “complete” event
    if (!isVisible || !animationSrc) return;

    const lottieEl = lottieRef.current;
    if (!lottieEl) return;

    // Make sure the animation does not loop
    lottieEl.loop = false;

    const handleComplete = () => {
      sessionStorage.setItem("hasSeenPreloader", "true");
      setIsVisible(false);
      if (onFinish) onFinish();
    };

    lottieEl.addEventListener("complete", handleComplete);
    return () => {
      lottieEl.removeEventListener("complete", handleComplete);
    };
  }, [animationSrc, isVisible, onFinish]);

  // If not visible or no animation source yet, render nothing
  if (!isVisible || !animationSrc) return null;

  return (
    <div className={styles.preloader}>
      <lottie-player
        key={animationSrc}        // Force re-render if the src changes (mobile↔desktop)
        ref={lottieRef}
        src={animationSrc}
        background="transparent"
        speed="1"
        autoplay
        className={styles.lottie}
      />
    </div>
  );
};

export default Preloader;
