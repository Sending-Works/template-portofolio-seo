"use client";

import BottomNav from "./BottomNav";
import ToggleTheme from "./ToggleTheme";
import ScrollOnTop from "./ScrollOnTop";

const BottomControls = () => {
  return (
    <div
      className="fixed inset-x-0 z-50 pointer-events-none px-4"
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
      aria-label="Bottom controls"
    >
      <div className="relative mx-auto max-w-screen-xl">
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
  );
};

export default BottomControls;