import React, { useState, useEffect, useRef } from 'react';
import Marquee from 'react-fast-marquee';

// A helper function that smoothly transitions a value from start to end over a given duration (ms)
// using an easeInOutQuad easing function.
const smoothTransition = (start, end, duration, updateFn, onComplete) => {
  const startTime = performance.now();
  const animate = (currentTime) => {
    const elapsed = currentTime - startTime;
    const t = Math.min(elapsed / duration, 1);
    // EaseInOutQuad easing
    const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const value = start + (end - start) * eased;
    updateFn(value);
    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      if (onComplete) onComplete();
    }
  };
  requestAnimationFrame(animate);
};

const ScrollControlledCarousel = () => {
  // Replace these URLs with your actual images.
  const images = [
    'krishna.svg',
    'acomp.svg',
    'zcomp.svg',
    'billcomp.svg',
    'DB-08.png',
    'atbb.svg',
    'izzari.png',
  ]

  const normalSpeed = 50; // Fixed speed (pixels per second) used as the reference for transitions.
  const [direction, setDirection] = useState('right');
  const [speed, setSpeed] = useState(normalSpeed);
  const [play, setPlay] = useState(true);
  const [isReversing, setIsReversing] = useState(false);
  const lastScrollY = useRef(window.pageYOffset);

  // Listen to scroll events to detect a change in scroll direction.
  useEffect(() => {
    const handleScroll = () => {
     
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [direction, isReversing]);

  // Initiate a reversal: force the speed to normalSpeed, then smoothly decelerate from normalSpeed to 0,
  // pause briefly, switch direction, and smoothly accelerate from 0 to normalSpeed.
  const initiateReverse = (newDirection) => {
    setIsReversing(true);
    // Force the speed to normalSpeed regardless of its current value.
    setSpeed(normalSpeed);

    // Smoothly decelerate from normalSpeed to 0 over 300ms.
    smoothTransition(normalSpeed, 0, 300, setSpeed, () => {
    //   setPlay(false); // Pause the marquee at its current position.
      // Pause briefly (100ms) before switching direction.
      setTimeout(() => {
        setDirection(newDirection);
        // Smoothly accelerate from 0 to normalSpeed over 300ms.
        smoothTransition(0, normalSpeed, 300, setSpeed, () => {
          setPlay(true); // Resume the marquee.
          setIsReversing(false);
        });
      }, 1);
    });
  };

  return (
    <div style={{ width: '100vw', overflow: 'hidden' }}>
      <Marquee
        direction={direction}
        speed={speed}
        play={play}
        autoFill={true}
        gradient={false}
        pauseOnHover={false}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        {images.map((src, idx) => (
          <div
            key={idx}
            style={{
              margin: '0 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img
              src={src}
              alt={`Slide ${idx}`}
              style={{ width: '100%', maxWidth: '300px', display: 'block' }}
            />
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default ScrollControlledCarousel;
