
import React, { useEffect, useRef, useState } from "react";
import "./about.css";
import WaveAnimation from "../app/Components/waveanimation/WaveAnimation";
import Menubar from "../app/Components/Menubar";
import BottomFooter from "../app/Components/BottomFooter/BottomFooter";
import WavySection from "../app/Components/WavySection";
import AboutHero from "../app/AboutUsPage/AboutHero";
import CallbackForm from "../app/Components/CallbackForm";

const AboutUs = () => {
  const events = [
    {
      date: "Dec '23",
      title: "The Beginning",
      description:
        "After years as an international esports athlete and content creator for Team Vitality, Arav Narang collaborated with global brands like Adidas, Activision, Corsair and AMD. In December, he transitioned to marketing, consulting for BillCut and laying the foundation for Wottl.",
    },
    {
      date: "Mar '24",
      title: "Wottl is Born",
      description:
        "Wottl launches with BillCut, Adhvaita and ATBB as its first clients. We help brands build a strong digital presence and connect with the right audience",
    },
    {
      date: "Jun '24",
      title: "Building the Team",
      description:
        "Wottl expands to 8 as Sonu Nigam, a gaming industry veteran with leadership experience, joins as Head of Operations. Anshik Zanzote, with a proven record in creative strategy and content becomes Head of Content & Strategy.",
    },
    {
      date: "Dec '24",
      title: "Growth & Recognition",
      description:
        "Zenner India And Izzari Jewellery partner with Wottl. BillCut hits record-breaking ROAS, driven by organic and paid strategies. The team grows to 14, introducing new expertise and services to meet evolving client needs.",
    },
  ];
  

  const teamMembers = [
    {
      id: 1,
      name: "Arav Narang",
      role: "Founder & CEO",
      image: "/aarav.jpg",
      linkedin: "/",
    },
    {
      id: 2,
      name: "Sonu Nigam",
      role: "Head of Operations",
      image: "/Sonu Nigam (Project Manager) 2.jpg",
      linkedin: "/",
    },
    {
        id: 3,
        name: "Srajan Shrama",
        role: "Head of Content",
        image: "Srajan Sharma(Head of Content).jpg",
        linkedin: "/",
    },
    {
        id: 4,
        name: "Arnav Kamboj",
        role: "Strategy and Partneships",
        image: "/wottlfounder.jpg",
        linkedin: "/",
      },
    {
      id: 5,
      name: "Vaishnav Hadawale",
      role: "Post Production Specialist",
      image: "/Vaishnav Hadawale (Post Production Specialist).jpg",
      linkedin: "/",
    },
    {
      id: 6,
      name: "Anshik Zanzote",
      role: "Graphic Designer",
      image: "/Anshik Zanzote (Graphics Designer).png",
      linkedin: "/",
    },
  ];

  // For shrinking the Menubar after a threshold
  const [isScrolled, setIsScrolled] = useState(false);

  // Track which timeline item is active/centered
  const [activeIndex, setActiveIndex] = useState(null);

  // Additional menubar "dark" logic if needed
  const [isMenubarDark, setIsMenubarDark] = useState(false);

  // Track the fixed dot's horizontal position (or null if hidden)
  const [dotX, setDotX] = useState(null);
  const [showCallbackForm, setShowCallbackForm] = useState(false);

  // Refs for each timeline item container
  const timelineRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      // 1) Check if user scrolled a bit for menubar shrink effect
      const threshold = window.innerHeight * 0.01;
      setIsScrolled(window.scrollY > threshold);

      // 2) (Optional) for menubar "dark" logic
      const darkThreshold1 = window.innerHeight * 0.8;
      const darkThreshold2 = window.innerHeight * 2;
      if (window.scrollY > darkThreshold1) {
        setIsMenubarDark(true);
      } else if (window.scrollY > darkThreshold2) {
        setIsMenubarDark(false);
      } else {
        setIsMenubarDark(false);
      }

      // 3) Determine which timeline item covers the center of the screen
      const windowCenter = window.innerHeight / 2;
      let newActiveIndex = null;

      for (let i = 0; i < timelineRefs.current.length; i++) {
        const itemRef = timelineRefs.current[i];
        if (!itemRef) continue;

        const rect = itemRef.getBoundingClientRect();
        const itemTop = rect.top;
        const itemBottom = rect.bottom;

        // If the center is between the top and bottom of this item,
        // this item is "active".
        if (itemTop < windowCenter && itemBottom > windowCenter) {
          newActiveIndex = i;
          break;
        }
      }

      // 4) Set the active item
      setActiveIndex(newActiveIndex);

      // 5) Position (or hide) the dot
      if (newActiveIndex === null) {
        // No active item => hide the dot
        setDotX(null);
      } else {
        // The line from the active item
        const currentItem = timelineRefs.current[newActiveIndex];
        if (!currentItem) {
          setDotX(null);
          return;
        }

        // Find the vertical line element
        const lineEl = currentItem.querySelector(".timeline-date-line");
        if (!lineEl) {
          setDotX(null);
          return;
        }

        // Check if the line itself covers the center
        const lineRect = lineEl.getBoundingClientRect();
        if (lineRect.top < windowCenter && lineRect.bottom > windowCenter) {
          // Dot should appear at the center of the line's X
          const centerX = lineRect.left + lineRect.width / 2;
          setDotX(centerX);
        } else {
          // The center of the screen is not over the line
          setDotX(null);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger once on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {/* Navigation */}
      <Menubar showLogo={true} isShrunk={isScrolled} setShowCallbackForm={setShowCallbackForm}/>

      {/* Dot that stays fixed in the viewport (only if dotX != null) */}
      {dotX !== null && (
        <div
          className="fixedDot"
          style={{ left: dotX, top: "50%" }}
        />
      )}

      <div className="heroSection">
        <AboutHero />
        <WaveAnimation />
      </div>

      {/* Timeline Section */}
      <div className="timelineSection">
        {/* Title */}
        <div className="timelineIntro">
          <WavySection color="#F4F4F4">HOW IT&apos;S GOING</WavySection>
        </div>

        {/* Triangles Image */}
        <div className="timelineTriangles">
          <img src="triangles.png" alt="Triangles" />
        </div>

        {/* Timeline Items */}
        <div className="timelineWrapper">
          {events.map((item, index) => (
            <div
              key={index}
              className={`timeLineItemContainer ${
                activeIndex === index ? "active" : ""
              }`}
              ref={(el) => (timelineRefs.current[index] = el)}
            >
              <div className="timelineItemDate">
                {item.date}
                {/* This line scrolls behind the fixed dot */}
                <div className="timeline-date-line" />
              </div>
              <div className="timelineEventContainer">
                {/* Leaves behind each event */}
                <div className="leaves">
                  <img src="leaves.png" alt="Leaves" />
                </div>

                {/* Timeline Item */}
                <div className="timelineItem">
                  <div className="content">
                    <span className="timeline-item-title">{item.title}</span>
                    <span className="timeline-item-description">
                      {item.description}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="teamSection">
        {/* Wave border on top */}
        <img
          src="/border-wave.png"
          alt="border wave"
          className="teamBorderWave"
        />

        {/* Section Title */}
        <div className="teamIntro">
          <WavySection color="#CE523A">MEET THE TEAM</WavySection>
        </div>

        {/* Team Grid */}
        <div className="teamGrid">
          {teamMembers.map((member) => (
            <div key={member.id} className="teamCard">
              <img src={member.image} alt={member.name} className="teamImage" />
              <div className="teamInfo">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
                <div className="linkContainer">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedInIcon"
                  >
                    in
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Founder Message */}
        <div className="founderMessage">
          <div className="founderImage">
            <img src="/AravNarang(Founder)2.png" alt="Founder" />
          </div>
          <div className="messageContent">
            <WavySection color="#CE523A">FOUNDER&apos;S MESSAGE</WavySection>
            <p>
            We weren’t taught digital. We were raised in it. It’s not something we adapt to, It’s what we
            do best.</p>
            <p>Wottl was built on a simple belief: marketing should be as dynamic as the world it exists in.
            We’re here to be your partner in growth, your creative collaborator and your strategic
            advisor. What started as an idea is now a reality, one we shape every day alongside our
            incredible clients.</p>
            <p>We’re not just adapting to the digital future, we’re actively defining it. <b>Let’s build something
            great together.</b>
            </p>
            <p>
            <b>Warmly, <br /> Arav Narang</b>
            </p>
          </div>
        </div>
      </div>
      {/* Footer */}
      {showCallbackForm && <CallbackForm setCallbackForm={setShowCallbackForm} />}
      <BottomFooter setShowCallbackForm={setShowCallbackForm}/>
    </div>
  );
};

export default AboutUs;
