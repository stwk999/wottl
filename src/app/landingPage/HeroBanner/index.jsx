"use client";

import './HeroBanner.css';
import WaveAnimation from '../../Components/waveanimation/WaveAnimation';
import  { useState, useEffect } from "react";

const HeroBanner = ({noLogo}) => {

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);
  return (
    <div className={`hero-banner-container ${noLogo ? 'hero-background-without-logo' : 'hero-background'}`}>
      <div className='hero-banner-header'>
        Turning Ideas into Waves 
      </div>
      <div className='hero-banner-body'>
        Serious Growth, Zero 
      </div>
      <div className='hero-banner-body'>
        Boring Campaigns
      </div>
      {!isMobile&& <div className='hero-banner-description'>
        Transforming clicks into loyal customers with smart strategies, bold
      </div>}
      {!isMobile&& <div className='hero-banner-description'>
        creativity and measurable results
      </div>}

      {isMobile&& <div className='hero-banner-description'>
        Transforming clicks into loyal customers with smart strategies, bold creativity and measurable results
      </div>}
    </div>
    
  );
};

export default HeroBanner;
