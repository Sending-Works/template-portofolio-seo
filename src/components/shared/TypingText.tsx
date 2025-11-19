"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  words: string[];
  className?: string;
  typingSpeedMs?: number;    // kecepatan ketik
  deletingSpeedMs?: number;  // kecepatan hapus
  pauseMs?: number;          // jeda saat selesai satu kata
};

const TypingText = ({
  words,
  className,
  typingSpeedMs = 70,
  deletingSpeedMs = 40,
  pauseMs = 900,
}: Props) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [pause, setPause] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    return () => {
      mounted.current = false;
    };
  }, []);

  const prefersReduced =
    typeof window !== "undefined" &&
    "matchMedia" in window &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (prefersReduced) return;

    if (pause) {
      const t = setTimeout(() => setPause(false), pauseMs);
      return () => clearTimeout(t);
    }

    const current = words[index];
    const delay = deleting ? deletingSpeedMs : typingSpeedMs;

    const t = setTimeout(() => {
      if (!mounted.current) return;

      if (!deleting) {
        if (subIndex < current.length) {
          setSubIndex((v) => v + 1);
        } else {
          setPause(true);
          setDeleting(true);
        }
      } else {
        if (subIndex > 0) {
          setSubIndex((v) => v - 1);
        } else {
          setDeleting(false);
          setIndex((v) => (v + 1) % words.length);
        }
      }
    }, delay);

    return () => clearTimeout(t);
  }, [words, index, subIndex, deleting, pause, prefersReduced, typingSpeedMs, deletingSpeedMs, pauseMs]);

  if (prefersReduced) {
    return <span className={className}>{words[0]}</span>;
  }

  const text = words[index].slice(0, subIndex);

  return (
    <span className={className}>
      {text}
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1em] w-[2px] bg-current align-[-0.15em] animate-pulse"
      />
    </span>
  );
};

export default TypingText;