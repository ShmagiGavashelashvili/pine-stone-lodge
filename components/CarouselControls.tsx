"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselControlsProps {
  /** id of the scroll-snap list this controls */
  targetId: string;
  count: number;
}

/** Prev/next buttons and position dots for a scroll-snap list. Mobile only. */
export function CarouselControls({ targetId, count }: CarouselControlsProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const list = document.getElementById(targetId);
    if (!list) return;
    const onScroll = () => {
      const first = list.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(list).columnGap || "0");
      setIndex(Math.min(count - 1, Math.max(0, Math.round(list.scrollLeft / step))));
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    return () => list.removeEventListener("scroll", onScroll);
  }, [targetId, count]);

  function goTo(i: number) {
    const list = document.getElementById(targetId);
    const item = list?.children[i] as HTMLElement | undefined;
    item?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-pine/30 text-pine transition hover:bg-pine hover:text-white disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-pine";

  return (
    <div className="mt-4 flex items-center justify-center gap-4 md:hidden">
      <button type="button" aria-label="Previous review" disabled={index === 0} onClick={() => goTo(index - 1)} className={btn}>
        <ChevronLeft size={20} aria-hidden />
      </button>
      <p className="text-sm text-ink/75" aria-live="polite">
        Review {index + 1} of {count}
      </p>
      <button type="button" aria-label="Next review" disabled={index === count - 1} onClick={() => goTo(index + 1)} className={btn}>
        <ChevronRight size={20} aria-hidden />
      </button>
    </div>
  );
}
