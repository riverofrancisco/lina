"use client";

import { useEffect, useRef, useState } from "react";
import { IconArrowUp } from "@tabler/icons-react";

interface ScrollToTopButtonProps {
  ariaLabel: string;
}

export function ScrollToTopButton({ ariaLabel }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };

    const cancelAnimation = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", cancelAnimation, { passive: true });
    window.addEventListener("touchstart", cancelAnimation, { passive: true });

    return () => {
      cancelAnimation();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", cancelAnimation);
      window.removeEventListener("touchstart", cancelAnimation);
    };
  }, []);

  const handleScrollTop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const startY = window.scrollY;
    if (startY <= 0) return;

    const duration = Math.min(700, Math.max(400, startY * 0.25));
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, Math.round(startY * (1 - eased)));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label={ariaLabel}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-6 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-base-content/15 bg-base-100/75 text-accent backdrop-blur-md transition-all duration-300 hover:border-secondary hover:text-secondary ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <IconArrowUp size={18} stroke={1.75} />
    </button>
  );
}
