"use client"; 
import './AboutHero.css';
import React, { useState, useEffect } from "react";

const AboutHero = ({noLogo}) => {

  const [isMobile, setIsMobile] = useState(false);

  useEffect(()=>{
    if(window.innerWidth<900)
      setIsMobile(true);
    else
      setIsMobile(false);
  })
  return (

     <div className={`hero-banner-container ${noLogo ? 'hero-background-without-logo' : 'hero-background'}`}>
      {isMobile && (
        <>
          <picture className='hero-text-about-page'>
            {/* For small screens (e.g., max-width: 768px), use servicetext-mobile.png */}
            <source 
              media="(max-width: 1024px)" 
              srcSet="./mobab.svg" 
              
            />
            {/* For larger screens, use servicetext-desktop.png */}
            <source 
              media="(min-width: 769px)" 
              srcSet="./abmarkcrown.png" 
            />
            
            {/* Fallback img — used if the browser doesn't support <picture> or none of the media queries match */}
            <img 
              src="./servicetext.png" 
              alt="Services Heading" 
              className="crownOverlay"
            />
          </picture>

          <picture className='hero-text-about-page-dark'>
            {/* For small screens (e.g., max-width: 768px), use servicetext-mobile.png */}
            <source 
              media="(max-width: 1024px)" 
              srcSet="./mobab-dark.png" 
              
            />
            {/* For larger screens, use servicetext-desktop.png */}
            <source 
              media="(min-width: 769px)" 
              srcSet="./mobab-dark.png" 
            />
            
            {/* Fallback img — used if the browser doesn't support <picture> or none of the media queries match */}
            <img 
              src="./mobab-dark.png" 
              alt="Services Heading" 
              className="crownOverlay-dark"
            />
          </picture>

        </>)
      }

      {!isMobile && (
        <>
          <img src="./abmarkcrown.png" alt="Crown" className="crownOverlay" />
          <img src="./abmarkcrown-dark.png" alt="Crown" className="crownOverlay-dark crownOverlay" />
        </>
      )
      }
   </div>
  );
};

export default AboutHero;
