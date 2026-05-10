"use client";

import React, { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import styles from "./word.module.scss";

/**
 * Top-level component that splits text into words and characters,
 * and animates their reveal on scroll using Framer Motion.
 */
export default function AnimatedParagraph({ text, style = {} }) {
  const containerRef = useRef(null);

  /**
   * 1) useScroll: track the container's scroll progress
   *    - offset: ["start 0.9", "start 0.25"] means the animation starts
   *      when the container is 90% in view, and ends when it’s ~25% in view.
   */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"],
  });

  // Split the entire text into words
  const words = text.split(" ");

  return (
    <p className={styles.paragraph} ref={containerRef} style={style}>
      {words.map((word, wordIndex) => {
        // Range for this word:
        // e.g., if there are 10 words, the i-th word transforms from i/10 to (i+1)/10.
        const start = wordIndex / words.length;
        const end = start + 1 / words.length;

        return (
          <AnimatedWord
            key={wordIndex}
            word={word}
            range={[start, end]}
            scrollProgress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}

/**
 * Splits the word into characters for the reveal animation.
 */
function AnimatedWord({ word, range, scrollProgress }) {
  const chars = word.split("");
  const totalChars = chars.length;

  // Each character has a smaller sub-range within [range[0], range[1]].
  const amount = range[1] - range[0];
  const step = amount / totalChars;

  return (
    <span className={styles.word}>
      {chars.map((char, i) => {
        const charStart = range[0] + step * i;
        const charEnd = range[0] + step * (i + 1);

        return (
          <AnimatedCharacter
            key={i}
            char={char}
            range={[charStart, charEnd]}
            scrollProgress={scrollProgress}
          />
        );
      })}
      {/* A trailing space so words remain visually spaced */}
      &nbsp;
    </span>
  );
}

/**
 * Reveals a single character from opacity 0 => 1 over the scroll range.
 */
function AnimatedCharacter({ char, range, scrollProgress }) {
  // Map scroll progress within [range[0], range[1]] to [0,1] for opacity
  const opacity = useTransform(scrollProgress, range, [0, 1]);

  return (
    <span className={styles.characterWrapper}>
      {/* Shadow version (very low opacity). */}
      <span className={styles.shadow}>{char}</span>
      {/* Motion version (fades in). */}
      <motion.span style={{ opacity }} className={styles.revealed}>
        {char}
      </motion.span>
    </span>
  );
}
