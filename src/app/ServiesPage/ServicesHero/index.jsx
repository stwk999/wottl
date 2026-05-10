"use client";

import './HeroBanner.css';

const ServicesHero = ({ noLogo }) => {
  return (
    <div className={`hero-banner-container-services ${noLogo ? 'hero-background-without-logo' : 'hero-background'}`}>
      <picture className='picture-query-overlay'>
        {/* For small screens (e.g., max-width: 768px), use servicetext-mobile.png */}
        <source 
          media="(max-width: 1024px)" 
          srcSet="./mobserv.svg" 
        />
        {/* For larger screens, use servicetext-desktop.png */}
        <source 
          media="(min-width: 769px)" 
          srcSet="./serviceHeading.png" 
        />
        
        {/* Fallback img — used if the browser doesn't support <picture> or none of the media queries match */}
        <img 
          src="./serviceHeading.png" 
          alt="Services Heading" 
          className="crownOverlay"
        />
      </picture>
      <picture className='picture-query-overlay-dark'>
        {/* For small screens (e.g., max-width: 768px), use servicetext-mobile.png */}
        <source 
          media="(max-width: 1024px)" 
          srcSet="./servicesHeading-mobile-dark.png" 
        />
        {/* For larger screens, use servicetext-desktop.png */}
        <source 
          media="(min-width: 769px)" 
          srcSet="./serviceHeading-dark.png" 
        />
        
        {/* Fallback img — used if the browser doesn't support <picture> or none of the media queries match */}
        <img 
          src="/servicesHeading-mobile-dark.png" 
          alt="Services Heading" 
          className="crownOverlay-dark"
        />
      </picture>
    </div>
  );
};

export default ServicesHero;
