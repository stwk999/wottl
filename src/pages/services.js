"use client";

import "./services.css";
import React, { useEffect, useRef, useState } from "react";
import Menubar from "../app/Components/Menubar";
import AboutHero from "../app/AboutUsPage/AboutHero";
import WaveAnimation from "../app/Components/waveanimation/WaveAnimation";
import ServicesHero from "../app/ServiesPage/ServicesHero";
import BottomFooter from "../app/Components/BottomFooter/BottomFooter";
import LockedScrollParagraph from "../app/landingPage/LockedScrollParagraph/index.jsx";
import WavySection from "../app/Components/WavySection/index.jsx";
import ServiceDetailsBox from "../app/ServiesPage/ServiceDetailsBox/index.js";
import FunnelAnimation from "../app/ServiesPage/FunnelAnimation/index.js";
import CallbackForm from '../app//Components/CallbackForm';

const serviceData = [
  {
    title: "Brand Awareness",
    services: [
      "Content Creation & Strategy",
      "Branding, Design & Visual Identity",
      "Creative Graphics & Visual Design",
      "Video Production (Motion Graphics, Animations, 3D, CGI)",
      "Copywriting & Storytelling (Posts, Blogs, Ads)",
    ],
  },
  {
    title: "Lead Generation",
    services: [
      "Performance Marketing (Meta, Google Ads, PPC)",
      "SEO & Organic Growth (On-Page, Off-Page, Technical)",
      "Email Marketing & Lead Nurturing",
      "Interactive Video & Campaigns",
    ],
  },
  {
    title: "Conversion",
    services: [
      "Conversion Rate Optimization (CRO)",
      "Retargeting & Remarketing",
      "Web Development & Design",
      "A/B Testing & User Experience (UX)",
    ],
  },
  {
    title: "Loyalty & Retention",
    services: [
      "Customer Relationship Management (CRM)",
      "Community Building & Engagement",
    ],
  },
];

const text = `We know digital marketing can feel overwhelming. There are
countless strategies, platforms and endless buzzwords. At Wottl, we simplify that. Our
services cover everything your brand needs to grow, from grabbing attention to turning
visitors into loyal customers. Whether you're starting fresh or scaling up, we build creative, data-driven strategies that actually work and make it look good while we’re at it.`;

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenubarDark, setIsMenubarDark] = useState(false);
  const [dotX, setDotX] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const timelineRefs = useRef([]);
  const [showCallbackForm, setShowCallbackForm] = useState(false);

  const styles = isMobile? {
    fontFamily: "Gabarito",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.2",
    letterSpacing: "-0.77px",
    maxWidth: "90vw",
    padding: "75px 0px"
  }: {
   fontFamily: "Gabarito",
    fontStyle: "normal",
    fontWeight: 600,
    lineHeight: "1.2",
    letterSpacing: "-0.77px",
    maxWidth: "80vw",
    padding: "100px 0px"
  }
 
  // Detect mobile widths
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsMobile(true);
    } else {
      setIsMobile(false);
    }
  }, []);

  // Scroll handler for menubar + active index + dot position
  useEffect(() => {
    const handleScroll = () => {
      // 1) Menubar shrink effect
      const threshold = window.innerHeight * 0.01;
      setIsScrolled(window.scrollY > threshold);

      // 2) Menubar "dark" logic
      const darkThreshold1 = window.innerHeight * 0.8;
      const darkThreshold2 = window.innerHeight * 2;
      if (window.scrollY > darkThreshold1) {
        setIsMenubarDark(true);
      } else if (window.scrollY > darkThreshold2) {
        setIsMenubarDark(false);
      } else {
        setIsMenubarDark(false);
      }

      // 3) Determine closest service item to viewport center
      const windowCenter = window.innerHeight / 2;
      let bestIndex = 0;
      let minDistance = Infinity;

      timelineRefs.current.forEach((itemRef, index) => {
        if (!itemRef) return;
        const rect = itemRef.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(windowCenter - itemCenter);
        if (distance < minDistance) {
          minDistance = distance;
          bestIndex = index;
        }
      });

      setActiveIndex(bestIndex);

      // 4) Position the dot
      const currentItem = timelineRefs.current[bestIndex];
      if (currentItem) {
        const lineEl = currentItem.querySelector(".timeline-date-line");
        if (lineEl) {
          const lineRect = lineEl.getBoundingClientRect();
          if (lineRect.top < windowCenter && lineRect.bottom > windowCenter) {
            const centerX = lineRect.left + lineRect.width / 2;
            setDotX(centerX);
          } else {
            setDotX(null);
          }
        } else {
          setDotX(null);
        }
      } else {
        setDotX(null);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // trigger once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="service-container">
      {/* Menubar */}
      <Menubar showLogo={true} isShrunk={isScrolled} dark={isMenubarDark} setShowCallbackForm={setShowCallbackForm}/>

      {/* Hero + Wave */}
      <div style={{ height: "100vh", width: "100%" }}>
        <ServicesHero />
        <WaveAnimation />
      </div>

      {/* LockedScrollParagraph Section */}
      <div className="lockedParagraphServiePage"
      >
        <LockedScrollParagraph
          text={text}
          style={styles}
          threshold={0.4}
          rootMargin={"-10% 0px -25% 0px"}
        />
      </div>

      {/* Decorative wave image */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "sticky",
        }}
      >
        <img
          src="/border-wave.png"
          alt="Decorative Wave"
          style={{ width: "100%", maxWidth: "100%", marginTop: "-5px" }}
        />
      </div>

      {/* Services Title */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "space-around",
          marginTop: "200px",
        }}
      >
        <WavySection color="#CE523A">SERVICES WE OFFER</WavySection>
      </div>

      {/* Funnel + Service List */}
      <div
      className="funnel-and-services-section"
      >
        {/* Show funnel only if NOT mobile */}
        {!isMobile && <FunnelAnimation activeIndex={activeIndex} />}

        {/* Service Boxes */}
        <div className="serviceListSection">
          {serviceData.map((serviceItem, index) => (
            <div key={index} ref={(el) => (timelineRefs.current[index] = el)}>
              <ServiceDetailsBox
                title={serviceItem.title}
                services={serviceItem.services}
              />
            </div>
          ))}
        </div>
      </div>
      {showCallbackForm && <CallbackForm setCallbackForm={setShowCallbackForm} />}
      <BottomFooter setShowCallbackForm={setShowCallbackForm}/>
    </div>
  );
};

export default Services;
