"use client";
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './Menubar.css';

const Logo = () => {
  return (
    <Link href="/">
      <div className="logo-text ostSemibold">Wottl Marketing</div>
    </Link>
  );
};

const menuItems = [
  { label: 'Home', link: '/' },
  { label: 'About Us', link: '/about' },
  { label: 'Services', link: '/services' },
  { label: 'For Creators', link: '/creator' },
];

const Menubar = ({
  showLogo,
  isShrunk,
  setShowCallbackForm,
  darkModeDisabled = false,
  hiddenIndex = -1
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [isBackgroundDark, setIsBackgroundDark] = useState(false);
  const menubarRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedDarkMode = localStorage.getItem('darkMode') === 'true';
      if (!darkModeDisabled) {
        setDarkMode(savedDarkMode);
      }
      if (savedDarkMode) {
        document.body.classList.add('dark-mode');
      }
    }
  }, [darkModeDisabled]);

  const handleToggleDarkMode = () => {
    const newMode = !darkMode;
    if (!darkModeDisabled) {
      setDarkMode(newMode);
    }
    localStorage.setItem('darkMode', newMode);

    if (newMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const handleBookACall = () => {
    setShowCallbackForm(true);
  };

  const getEffectiveBackgroundColor = (element) => {
    while (element && element !== document.documentElement) {
      const bg = window.getComputedStyle(element).backgroundColor;
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        return bg;
      }
      element = element.parentElement;
    }
    return 'rgb(255, 255, 255)';
  };

  useEffect(() => {
    const checkBackground = () => {
      if (!isShrunk) {
        setIsBackgroundDark(false);
        return;
      }
      if (!menubarRef.current) return;

      const rect = menubarRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top - 2;

      const elementBelow = document.elementFromPoint(x, y);
      if (elementBelow) {
        const effectiveBg = getEffectiveBackgroundColor(elementBelow);
        const match = effectiveBg.match(
          /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/
        );
        if (match) {
          const r = parseInt(match[1], 10);
          const g = parseInt(match[2], 10);
          const b = parseInt(match[3], 10);
          const a = match[4] !== undefined ? parseFloat(match[4]) : 1;

          if (a === 0) {
            setIsBackgroundDark(false);
            return;
          }
          const brightness = (r * 299 + g * 587 + b * 114) / 1000;
          setIsBackgroundDark(brightness < 128);
        } else {
          setIsBackgroundDark(false);
        }
      }
    };

    checkBackground();
    window.addEventListener('scroll', checkBackground);
    window.addEventListener('resize', checkBackground);
    return () => {
      window.removeEventListener('scroll', checkBackground);
      window.removeEventListener('resize', checkBackground);
    };
  }, [isShrunk]);

  return (
    <>
      {/* === DESKTOP MENUBAR === */}
      <div
        ref={menubarRef}
        className={`menubar-container desktop-only ${isShrunk ? 'shrunk' : ''} ${darkMode || isBackgroundDark ? 'dark-text' : ''}`}
      >
        <div className="menubar-section">
          {(!showLogo && !darkMode) && <div className="hidden-logo" />}
          {(showLogo || darkMode) && <Logo />}

          <div className="menu-section">
            {menuItems.map((item, index) => {
              if (index !== hiddenIndex)
                return (
                  <Link href={item.link} key={item.label}>
                    <div className="menu-item">{item.label}</div>
                  </Link>
                );
            })}
          </div>

          <div className="book-a-call-button" onClick={handleBookACall}>
            Book a Call
          </div>

          {!darkModeDisabled && (
            <div className={`darkModeToggle ${darkMode ? 'dark' : 'light'}`} onClick={handleToggleDarkMode}>
              <div className="toggle-circle">
                <img
                  src={darkMode ? '/toggleIcons/moon.svg' : '/toggleIcons/sun.svg'}
                  alt="toggle-icon"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* === MOBILE MENUBAR === */}
      <div
        className={`menubar-container mobile-only ${isShrunk ? 'shrunk' : ''} ${darkMode || isBackgroundDark ? 'dark-text' : ''}`}
      >
        <div className="menubar-section mobile" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Always show Logo */}
          <Logo />

          {/* Hamburger Icon */}
          <div className="hamburger" onClick={() => setMobileMenuOpen(true)}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>
        </div>
      </div>

      {/* === MOBILE NAV OVERLAY === */}
      <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-header">
          <div className="close-btn" onClick={() => setMobileMenuOpen(false)}>
            &times;
          </div>
        </div>

        <div className="mobile-menu-items">
          {menuItems.map((item) => (
            <Link href={item.link} key={item.label}>
              <div className="mobile-menu-item" onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </div>
            </Link>
          ))}

          <div className="mobile-book-a-call-button" onClick={() => {
            setMobileMenuOpen(false);
            handleBookACall();
          }}>
            Book a Call
          </div>

          {!darkModeDisabled && (
            <div className={`darkModeToggle ${darkMode ? 'dark' : 'light'}`} onClick={() => {
              handleToggleDarkMode();
              setMobileMenuOpen(false);
            }} style={{ marginTop: '2rem' }}>
              <div className="toggle-circle">
                <img
                  src={darkMode ? '/toggleIcons/moon.svg' : '/toggleIcons/sun.svg'}
                  alt="toggle-icon"
                />
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Menubar;
