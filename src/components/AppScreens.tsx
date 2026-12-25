"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";

const screens = [
  { src: "/2.webp", alt: "Driver schedule and trip map" },
  { src: "/5.webp", alt: "Arrival reminder at a pickup location" },
  { src: "/4.webp", alt: "Passenger boarding confirmation" },
  { src: "/3.webp", alt: "Drop-off and wait options" },
  { src: "/6.webp", alt: "Trip completion signature" },
  { src: "/1.webp", alt: "Trip dashboard and history" },
];

export default function AppScreens() {
  const [first, setFirst] = useState(0);
  const last = first + 2;
  const button =
    "grid size-11 place-items-center rounded-full border border-periwinkle hover:bg-white";

  return (
    <div role="group" aria-label="Driver app screenshots">
      <div className="mx-auto flex max-w-[26rem] gap-4">
        {screens.slice(first, last).map(({ src, alt }) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={230}
            height={498}
            className="h-auto w-[calc(50%-0.5rem)] rounded-2xl border border-border"
            unoptimized
          />
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-5">
        <button
          type="button"
          aria-label="Previous screenshots"
          onClick={() => setFirst((first + screens.length - 2) % screens.length)}
          className={button}
        >
          <ArrowLeftIcon aria-hidden size={20} />
        </button>
        <span aria-live="polite" className="text-sm tabular-nums">
          {first + 1}–{last} of {screens.length}
        </span>
        <button
          type="button"
          aria-label="Next screenshots"
          onClick={() => setFirst(last % screens.length)}
          className={button}
        >
          <ArrowRightIcon aria-hidden size={20} />
        </button>
      </div>
    </div>
  );
}
