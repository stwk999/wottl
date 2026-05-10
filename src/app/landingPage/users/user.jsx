"use client";

import React, { useRef, useEffect } from "react";
import "./user.css";
import WavySection from "../../Components/WavySection";
import AnimatedLogos from './AnimatedLogos';



function Grid() {
  const containerRef = useRef(null);

  /**
   * 1) Use useScroll to track container's scroll position.
   *    offset: ["start end", "end start"] => 
   *      0 => top of container at bottom of viewport
   *      1 => bottom of container at top of viewport
   */

  return (
    <div className="main" ref={containerRef}>
      <div className="first">
        <div className="wavyline">
          <WavySection color="#CE523A">OUR CLIENTS</WavySection>
        </div>

        <AnimatedLogos/>

        {/* <motion.div className="client-logo-section-parent" ref={ref} >
            <div className="client-logo-section">
              {[...images].map((image, index)=>(
                  <img
                    src={image}
                    alt={index}
                    key={index}
                  />
              ))}
            </div>
            <div className="client-logo-section">
              {[...images].map((image, index)=>(
                  <img
                    src={image}
                    alt={index}
                    key={index}
                  />
              ))}
            </div>
        </motion.div> */}

        <div className="text">
          <p>
            Trusted by brands like BillCut, Zenner and more, we deliver impactful results across industries.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Grid;
