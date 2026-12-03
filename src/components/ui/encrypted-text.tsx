"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  /**
   * Time in milliseconds between revealing each subsequent real character.
   * Lower is faster. Defaults to 50ms per character.
   */
  revealDelayMs?: number;
  /** Optional custom character set to use for the gibberish effect. */
  charset?: string;
  /**
   * Time in milliseconds between gibberish flips for unrevealed characters.
   * Lower is more jittery. Defaults to 50ms.
   */
  flipDelayMs?: number;
  /** CSS class for styling the encrypted/scrambled characters */
  encryptedClassName?: string;
  /** CSS class for styling the revealed characters */
  revealedClassName?: string;
};

const DEFAULT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

function generateRandomCharacter(charset: string): string {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

function generateGibberishPreservingSpaces(original: string, charset: string): string {
  if (!original) return "";
  let result = "";
  for (let i = 0; i < original.length; i += 1) {
    const ch = original[i];
    result += ch === " " ? " " : generateRandomCharacter(charset);
  }
  return result;
}

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  encryptedClassName,
  revealedClassName,
}) => {
  const [revealCount, setRevealCount] = useState<number>(0);
  const [, setScrambleVersion] = useState(0);
  const scrambleCharsRef = useRef<string[]>(
    text ? generateGibberishPreservingSpaces(text, charset).split("") : [],
  );

  useEffect(() => {
    // Reset state for a fresh animation whenever dependencies change
    const initial = text ? generateGibberishPreservingSpaces(text, charset) : "";
    scrambleCharsRef.current = initial.split("");
    setRevealCount(0);

    let currentRevealCount = 0;
    const revealTimer = window.setInterval(
      () => {
        currentRevealCount = Math.min(text.length, currentRevealCount + 1);
        setRevealCount(currentRevealCount);

        if (currentRevealCount >= text.length) {
          window.clearInterval(revealTimer);
        }
      },
      Math.max(1, revealDelayMs),
    );

    const flipTimer = window.setInterval(
      () => {
        for (let index = currentRevealCount; index < text.length; index += 1) {
          if (text[index] !== " ") {
            scrambleCharsRef.current[index] = generateRandomCharacter(charset);
          } else {
            scrambleCharsRef.current[index] = " ";
          }
        }
        setScrambleVersion((version) => version + 1);

        if (currentRevealCount >= text.length) {
          window.clearInterval(flipTimer);
        }
      },
      Math.max(16, flipDelayMs),
    );

    return () => {
      window.clearInterval(revealTimer);
      window.clearInterval(flipTimer);
    };
  }, [text, revealDelayMs, charset, flipDelayMs]);

  if (!text) return null;

  return (
    <motion.span className={cn(className)} aria-label={text} role="text">
      {text.split("").map((char, index) => {
        const isRevealed = index < revealCount;
        const displayChar = isRevealed
          ? char
          : char === " "
            ? " "
            : (scrambleCharsRef.current[index] ?? generateRandomCharacter(charset));

        return (
          <span key={index} className={cn(isRevealed ? revealedClassName : encryptedClassName)}>
            {displayChar}
          </span>
        );
      })}
    </motion.span>
  );
};
