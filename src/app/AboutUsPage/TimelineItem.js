"use client";

// In your about.js (or import from a separate file)
import React, { useRef, useState, useEffect } from "react";
// (Other imports remain the same)

const AnimatedTimelineEvent = ({ event, index }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // When 50% of the item is visible, mark it as in view.
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target); // Only animate once.
        }
      },
      {
        threshold: 0.5, // Adjust this value if needed.
      }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  // Choose the direction based on index:
  const direction = index % 2 === 0 ? "left" : "right";
  const animationClass = inView ? `slide-in-${direction}` : `hidden-${direction}`;

  return (
    <div
      ref={ref}
      className={`timeline-event ${animationClass}`}
      style={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div className="leaves">
        <img src="leaves.png" alt="Leaves" />
      </div>
      <div className="timelineItem">
        <div className="date">{event.date}</div>
        <div className="content">
          <h3>{event.title}</h3>
          <p>{event.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AnimatedTimelineEvent;
