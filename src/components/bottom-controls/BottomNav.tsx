"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useLayoutEffect, useCallback } from "react";
import { Icon } from "@iconify/react";

type Item = {
  label: string; // label default (≥ sm)
  labelShort?: string; // label versi pendek (untuk mobile < sm)
  href: string; // e.g. /#home
  icon: string; // iconify name, e.g. "lucide:home"
};

const items: Item[] = [
  { label: "Home", href: "/#home", icon: "lucide:home" },
  { label: "About Me", labelShort: "About", href: "/#about", icon: "lucide:user" }, // ← label responsif
  { label: "Skills", href: "/#skills", icon: "lucide:sparkles" },
  { label: "Project", href: "/#projects", icon: "lucide:folder" },
  { label: "Contact", href: "/#contact", icon: "lucide:mail" },
];

const sectionIds = ["home", "about", "skills", "projects", "contact"];

const BottomNav = () => {
  const [activeId, setActiveId] = useState<string>("home");

  // Refs untuk glider/ukur
  const navRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const gliderRef = useRef<HTMLSpanElement | null>(null);
  const rafId = useRef<number | null>(null);

  // Posisi glider
  const [glider, setGlider] = useState<{ center: number; w: number }>({ center: 0, w: 0 });

  // Lock update dari IO/hash saat smooth scroll
  const lockedRef = useRef(false);
  const unlockTimeoutRef = useRef<number | null>(null);
  const lockFor = useCallback((ms: number) => {
    lockedRef.current = true;
    if (unlockTimeoutRef.current) {
      window.clearTimeout(unlockTimeoutRef.current);
      unlockTimeoutRef.current = null;
    }
    unlockTimeoutRef.current = window.setTimeout(() => {
      lockedRef.current = false;
      if (unlockTimeoutRef.current) {
        window.clearTimeout(unlockTimeoutRef.current);
        unlockTimeoutRef.current = null;
      }
    }, ms);
  }, []);

  // Sinkron dari hash awal + navigasi history
  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncFromUrl = () => {
      if (lockedRef.current) return; // jangan override saat klik + smooth scroll
      const id = (window.location.hash || "#home").replace("#", "") || "home";
      setActiveId(id);
    };
    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, []);

  // Observe section untuk highlight saat scroll
  useEffect(() => {
    if (typeof window === "undefined") return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockedRef.current) return; // tahan update selama smooth scroll klik
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
          const newHash = `#${visible.target.id}`;
          if (window.location.hash !== newHash) {
            window.history.replaceState(null, "", newHash);
          }
        }
      },
      {
        rootMargin: "0px 0px -40% 0px",
        threshold: [0.35, 0.5, 0.7],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const isActive = useMemo(
    () => (href: string) => {
      const target = href.split("#")[1] ?? "";
      return target === activeId;
    },
    [activeId]
  );

  // Hitung posisi/ukuran glider: gunakan center (lepas dari lebar)
  const recomputeGlider = useCallback(() => {
    const key = items.find((it) => it.href.endsWith(`#${activeId}`))?.href;
    const linkEl = key ? linkRefs.current[key] : null;
    const navEl = navRef.current;
    if (!linkEl || !navEl) return;

    const linkRect = linkEl.getBoundingClientRect();
    const navRect = navEl.getBoundingClientRect();

    const center = linkRect.left - navRect.left + linkRect.width / 2;
    const width = Math.max(20, Math.min(linkRect.width * 0.6, 64));

    setGlider({ center, w: width });
  }, [activeId]);

  const scheduleRecompute = useCallback(() => {
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      recomputeGlider();
      rafId.current = null;
    });
  }, [recomputeGlider]);

  // Initial compute dan aktifkan transisi via ref (tanpa setState efek)
  useLayoutEffect(() => {
    scheduleRecompute();
    const id = requestAnimationFrame(() => {
      const el = gliderRef.current;
      if (el) {
        el.style.willChange = "left, width";
        el.style.transition = "left 300ms ease-out, width 300ms ease-out";
      }
    });
    return () => cancelAnimationFrame(id);
  }, [scheduleRecompute]);

  // Recompute saat activeId berubah atau ukuran viewport berubah
  useEffect(() => {
    scheduleRecompute();
    const onResize = () => scheduleRecompute();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [scheduleRecompute]);

  // Cleanup lock timer
  useEffect(() => {
    return () => {
      if (unlockTimeoutRef.current) {
        window.clearTimeout(unlockTimeoutRef.current);
        unlockTimeoutRef.current = null;
      }
    };
  }, []);

  return (
    <nav
      ref={navRef}
      data-bottom-nav
      aria-label="Bottom Navigation"
      className="relative rounded-full border border-black/5 dark:border-white/10 bg-white/80 dark:bg-zinc-900/70 backdrop-blur-xl shadow-lg ring-1 ring-black/5 text-zinc-700 dark:text-zinc-100"
    >
      {/* Glider indikator: dinaikkan posisinya agar lebih dekat ke teks */}
      <span
        ref={gliderRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-0.5 rounded-full bg-accent bottom-[6px] sm:bottom-2 md:bottom-[10px]"
        style={{
          width: `${glider.w}px`,
          left: `${glider.center}px`,
          transform: "translateX(-50%)",
        }}
      />

      <ul
        ref={listRef}
        className="relative flex items-center gap-1 px-2 py-2 sm:px-3 sm:py-2 md:px-3.5 md:py-2.5"
      >
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                ref={(el) => {
                  linkRefs.current[item.href] = el;
                }}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={[
                  "relative flex flex-col items-center justify-center",
                  "gap-0.5 sm:gap-1",
                  "rounded-full px-2 py-1.5 sm:px-3 sm:py-2 md:px-3.5 md:py-2.5",
                  active ? "text-zinc-900 dark:text-white" : "opacity-90",
                ].join(" ")}
                onClick={(e) => {
                  const targetId = item.href.split("#")[1];
                  const el = targetId ? document.getElementById(targetId) : null;
                  if (el) {
                    e.preventDefault();

                    // Kunci update IO sementara; durasi diperkirakan dari jarak scroll
                    const distance = Math.abs(el.getBoundingClientRect().top);
                    const base = 350;
                    const extra = Math.min(550, (distance / window.innerHeight) * 400);
                    const duration = Math.max(300, Math.min(900, base + extra));
                    lockFor(duration);

                    // Gerakkan glider ke target
                    setActiveId(targetId);
                    // Scroll halus + sinkron URL
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                    window.history.pushState(null, "", `#${targetId}`);
                  }
                }}
              >
                <Icon icon={item.icon} className="text-[18px] sm:text-[20px] md:text-[22px]" />
                <span className="leading-none text-[10px] sm:text-[11px] md:text-xs">
                  {item.labelShort ? (
                    <>
                      <span className="sm:hidden">{item.labelShort}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </>
                  ) : (
                    item.label
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;