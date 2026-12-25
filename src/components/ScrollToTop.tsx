"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@phosphor-icons/react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="fixed right-3 bottom-4 z-30 grid size-11 place-items-center rounded-full border border-border bg-white text-navy hover:text-cobalt lg:right-6"
      aria-label="Scroll to top"
      onClick={() => {
        document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }}
    >
      <ArrowUpIcon aria-hidden weight="bold" size={19} />
    </button>
  );
}
