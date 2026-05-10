"use client";

import React from 'react';
import styles from './WaveAnimation.module.css';
// Replace these with the actual paths to your SVGs:

const WaveAnimation = () => {
  return (
    <div className={styles.animatedWaveContainer}>

      {/* First background wave */}
      <div className={styles.firstWave} />
        <div className={styles.floatingObject1}>
          <img src={'bobbingFish/BobbingJelly2.svg'} alt="Floating Object 1" />
        </div>

      {/* Wave layers */}
      <div className={styles.waveWrapper}>
        {/* Wave1 (top wave) */}
        <div className={styles.wave1}></div>

        {/* Object that floats between Wave1 and Wave2 */}

        {/* Wave2 */}
        <div className={styles.wave2}></div>

        {/* Object that floats between Wave2 and Wave3 */}
        <div className={styles.floatingObject2}>
          <img src={'bobbingFish/BobbingJelly2.svg'} alt="Floating Object 2" />
        </div>

        {/* Wave3 */}
        <div className={styles.wave3}></div>
        
        {/* Wave4 (bottom wave) */}
        <div className={styles.wave4}></div>
      </div>

    </div>
  );
};

export default WaveAnimation;
