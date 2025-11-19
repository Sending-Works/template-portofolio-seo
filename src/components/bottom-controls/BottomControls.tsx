"use client";

import { useEffect, useRef } from "react";
import BottomNav from "./BottomNav";
import ToggleTheme from "./ToggleTheme";
import ScrollOnTop from "./ScrollOnTop";

const BottomControls = () => {
  // lifterRef akan digeser naik saat mendekati footer
  const lifterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const lifter = lifterRef.current;
    if (!lifter) return;

    // Cari sentinel; fallback ke elemen <footer> jika sentinel belum ditambahkan
    const sentinel =
      (document.getElementById("footer-sentinel") as HTMLElement | null) ??
      (document.querySelector("[data-footer-sentinel]") as HTMLElement | null) ??
      (document.querySelector("footer") as HTMLElement | null);

    const extraOffset = 0; // ubah mis. ke 8 agar ada jarak ekstra di atas footer

    const update = () => {
      if (!lifter || !sentinel) return;
      const rect = sentinel.getBoundingClientRect();
      const overlap = Math.max(0, window.innerHeight - rect.top);
      const shift = Math.max(0, overlap - extraOffset);
      lifter.style.transform = shift > 0 ? `translateY(-${shift}px)` : "translateY(0)";
    };

    // Initial
    update();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };
    const onResize = () => update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let io: IntersectionObserver | null = null;
    if (sentinel && "IntersectionObserver" in window) {
      io = new IntersectionObserver(() => update(), {
        rootMargin: "0px 0px 0px 0px",
        threshold: [0, 0.01, 1],
      });
      io.observe(sentinel);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 z-50 pointer-events-none px-4"
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
      aria-label="Bottom controls"
    >
      <div className="relative mx-auto max-w-screen-xl">
        {/* lifter: elemen yang akan di-translate saat mendekati footer */}
        <div ref={lifterRef}>
          <div className="flex items-center justify-center gap-0">
            {/* Kiri: ToggleTheme */}
            <div
              className="pointer-events-auto shrink-0 flex items-center justify-start"
              style={{ width: "var(--bottom-controls-side, 72px)" }}
            >
              <ToggleTheme />
            </div>

            {/* Tengah: BottomNav */}
            <div className="pointer-events-auto">
              <BottomNav />
            </div>

            {/* Kanan: ScrollOnTop */}
            <div
              className="pointer-events-auto shrink-0 flex items-center justify-end"
              style={{ width: "var(--bottom-controls-side, 72px)" }}
            >
              <ScrollOnTop />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomControls;