"use client";

import React from "react";
import styles from "./BottomFooter.module.css";
import WavyLines from "../WavyLines/index";
import WaveAnimation from "../waveanimation/WaveAnimation";

const Footer = ({setShowCallbackForm}) => {
  const handleBookACall = () => {
    setShowCallbackForm(true);
  }
  
  return (
    <div className={styles.footerContainer}>
      {/* Wave Animation Section */}
      <WaveAnimation/>

      {/* Footer Content */}
      <footer className={styles.footer}>
        <div className={styles.topSection}>
          <h1 style={{ margin: "0", color: "white", fontSize: "2.5rem" }}>
            Let&apos;s work together!
          </h1>
          <button className={styles.scheduleButton} onClick={handleBookACall}>Schedule a Call</button>
          <WavyLines />
        </div>

        {/* Horizontally aligned sections */}
        <div className={styles.footerSections}>
          {/* Logo + Social Icons */}
          <div className={styles.footerBranding}>
            <div className={styles.logoContainer}>
              {/* Default White Logo for Desktop */}
              <img
                src="octopus.png"
                alt="Wottl Logo"
                className={`${styles.logoImage} ${styles.desktopLogo}`}
              />
              
              {/* Blue-Green Logo for Mobile */}
              <img
                src="moblogo.svg"
                alt="Wottl Mobile Logo"
                className={`${styles.logoImage} ${styles.mobileLogo}`}
              />

              <span className={styles.logoText}>Wottl</span>
            </div>
              <div className={styles.socialIcons}>
                <a href="https://www.instagram.com/wottl.in" target="_blank" rel="noopener noreferrer">
                  <img src="insta.png" alt="Instagram" className={styles.icon} />
                </a>
                <a href="mailto:work@wottl.in" target="_blank" rel="noopener noreferrer">
                  <img src="twitter.png" alt="Twitter" className={styles.icon} />
                </a>
                <a href="https://www.linkedin.com/company/wottl-marketing/?viewAsMember=true" target="_blank" rel="noopener noreferrer">
                  <img src="linkdin.png" alt="LinkedIn" className={styles.icon} />
                </a>
              </div>
          </div>

          {/* Footer Links */}
          <div className={styles.footerLinks}>
            <h4>INFO</h4>
            <ul>
            <li><a href="/">Home</a></li>
              <li><a href="/about">About us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/creator">Wottl- For Creators</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className={styles.footerContact}>
            <h4>CONTACT US</h4>
            <p>Friends Colony West, South Delhi</p>
            <p>New Delhi - 110065</p>
            <p>work@wottl.in</p>
          </div>
        </div>

        <div className={styles.copyright}>
          © 2024 Wottl Digital Marketing Agency.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
