"use client";

import { useEffect, useRef } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";

export default function MobileMenu({ children }: { children: React.ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOutside(event: Event) {
      const element = menu.current;
      if (element?.open && event.target instanceof Node && !element.contains(event.target)) {
        element.open = false;
      }
    }

    document.addEventListener("click", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  return (
    <details
      ref={menu}
      className="group lg:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="grid size-11 list-none place-items-center">
        <span className="sr-only group-open:hidden">Open menu</span>
        <ListIcon aria-hidden className="group-open:hidden" weight="bold" size={28} />
        <span className="sr-only hidden group-open:block">Close menu</span>
        <XIcon aria-hidden className="hidden group-open:block" size={26} />
      </summary>
      <div
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain border-y border-border bg-white"
        onClick={(event) => {
          if (menu.current && event.target instanceof Element && event.target.closest("a")) {
            menu.current.open = false;
          }
        }}
      >
        <div className="wrap pb-8">{children}</div>
      </div>
    </details>
  );
}
