"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

const SCROLL_THRESHOLD = 200;
const ENTER_MS = 320;
const EXIT_MS = 280;

const ScrollOnTop = () => {
  const [targetVisible, setTargetVisible] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  // Pantau scroll untuk menentukan visible target (boleh setState di event callback)
  useEffect(() => {
    const onScroll = () => setTargetVisible(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hitung delta X dari tepi kanan BottomNav ke posisi tombol saat ini
  const measureDx = () => {
    const btn = btnRef.current;
    const nav = document.querySelector("[data-bottom-nav]") as HTMLElement | null;
    if (!btn || !nav) return 0;
    const btnRect = btn.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    // Offset negatif (masuk ke dalam nav sedikit 8px)
    return navRect.right - btnRect.right - 8;
  };

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Terapkan animasi masuk/keluar setiap targetVisible berubah
  useLayoutEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    // Pastikan style dasar selalu ada
    btn.style.willChange = "transform, opacity";

    if (prefersReduced) {
      // Tanpa animasi: tampil/sempunyikan instan
      btn.style.transition = "none";
      btn.style.transform = "translateX(0)";
      btn.style.opacity = targetVisible ? "1" : "0";
      return;
    }

    if (targetVisible) {
      // Animasi masuk: dari dalam BottomNav ke tempatnya
      const dx = measureDx();
      // Setup posisi awal tanpa transisi
      btn.style.transition = "none";
      btn.style.transform = `translateX(${dx}px)`;
      btn.style.opacity = "0";
      // Frame berikut: transisikan ke posisi akhir
      requestAnimationFrame(() => {
        btn.style.transition =
          `transform ${ENTER_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out`;
        btn.style.transform = "translateX(0)";
        btn.style.opacity = "1";
      });
    } else {
      // Animasi keluar: kembali masuk ke BottomNav
      // Mulai dari posisi tampak
      btn.style.transition = "none";
      btn.style.transform = "translateX(0)";
      btn.style.opacity = "1";
      // Frame berikut: transisikan ke dalam BottomNav
      requestAnimationFrame(() => {
        const dx = measureDx();
        btn.style.transition =
          `transform ${EXIT_MS}ms ease-in, opacity ${Math.max(180, EXIT_MS - 80)}ms ease-in`;
        btn.style.transform = `translateX(${dx}px)`;
        btn.style.opacity = "0";
      });
    }
  }, [targetVisible, prefersReduced]);

  return (
    <button
      ref={btnRef}
      type="button"
      aria-label="Scroll to top"
      title="Scroll to top"
      aria-hidden={!targetVisible}
      // Non-aktifkan interaksi saat tidak visible
      className={[
        "inline-flex items-center justify-center",
        "rounded-full border border-black/5 dark:border-white/10",
        "bg-white/80 dark:bg-zinc-900/70",
        "backdrop-blur-xl shadow-lg ring-1 ring-black/5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:focus-visible:outline-zinc-500",
        "text-zinc-900 dark:text-white",
        targetVisible ? "" : "pointer-events-none",
      ].join(" ")}
      style={{
        width: "var(--bottom-nav-size, 44px)",
        height: "var(--bottom-nav-size, 44px)",
      }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Icon icon="lucide:chevron-up" className="text-[18px] sm:text-[20px] md:text-[22px]" />
      <span className="sr-only">Scroll to top</span>
    </button>
  );
};

export default ScrollOnTop;