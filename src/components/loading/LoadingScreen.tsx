"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const LoadingScreen = () => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  const progressRef = useRef(0);
  const targetRef = useRef(90);
  const doneRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onLoad = () => { targetRef.current = 100; };
    if (document.readyState === "complete") {
      targetRef.current = 100;
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const bar = barRef.current;
    const label = labelRef.current;
    if (!overlay || !bar || !label) return;

    bar.style.width = "0%";
    label.textContent = "0%";
    overlay.style.opacity = "1";
    overlay.style.pointerEvents = "auto";

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = () => {
      const progress = progressRef.current;
      const target = targetRef.current;

      const speed = prefersReduced ? 1 : 0.08;
      let next = progress + Math.max(0.3, (target - progress) * speed);
      if (target === 100) {
        next = progress + Math.max(0.8, (100 - progress) * (prefersReduced ? 0.2 : 0.12));
      }
      next = Math.min(next, target);
      progressRef.current = next;

      const pct = Math.round(next);
      bar.style.width = `${pct}%`;
      label.textContent = `${pct}%`;

      if (pct >= 100 && target === 100 && !doneRef.current) {
        doneRef.current = true;
        overlay.style.transition = "opacity 320ms ease-out";
        overlay.style.opacity = "0";
        window.setTimeout(() => {
          document.documentElement.removeAttribute("data-loading");
          overlay.style.display = "none";
        }, 340);
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-live="polite"
      aria-busy="true"
      className={[
        "fixed inset-0 z-[9999]",
        "flex flex-col items-center justify-center gap-6",
        "bg-zinc-50 dark:bg-zinc-950",
      ].join(" ")}
      style={{ opacity: 1 }}
    >
      <div className="w-[min(88vw,560px)] max-w-full">
        <div className="mb-2 text-center text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
          <span ref={labelRef}>0%</span>
        </div>

        {/* Track dengan ring accent */}
        <div className="relative h-2.5 sm:h-3 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden ring-1 ring-accent">
          {/* Fill mengikuti theme via accent. 
              Ganti 'bg-accent' → 'bg-accent-gradient' jika ingin efek gradient. */}
          <div
            ref={barRef}
            className="absolute left-0 top-0 h-full bg-accent relative"
            style={{ width: "0%" }}
          >
            {/* Outline/edge yang lebih terang di depan fill */}
            <span className="pointer-events-none absolute right-0 top-0 h-full w-[3px] bg-accent-strong" />
          </div>
        </div>

        {/* Credit dengan glow accent */}
        <p className="mt-3 text-center text-base sm:text-lg font-semibold tracking-wide">
          <span className="text-accent text-glow-accent">Designed by Sending Development</span>
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;