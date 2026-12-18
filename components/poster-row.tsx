"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import MovieCardSkeleton from "./skeletons/movie-card-skeleton";

export default function PosterRow({
  title,
  children,
  itemCount,
  loading,
}: {
  title: string;
  children: ReactNode;
  itemCount: number;
  loading?: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  function updateArrows() {
    const row = rowRef.current;
    if (!row) return;
    setCanScrollLeft(row.scrollLeft > 1);
    setCanScrollRight(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
  }

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    updateArrows();
    const observer = new ResizeObserver(updateArrows);
    observer.observe(row);
    return () => observer.disconnect();
  }, [loading, itemCount]);

  function scroll(direction: number) {
    const row = rowRef.current;
    if (!row) return;
    row.scrollBy({
      left: direction * row.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  if (!loading && itemCount === 0) return null;

  return (
    <section className="px-4 md:px-8">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
        {(canScrollLeft || canScrollRight) && (
          <div className="flex gap-1">
            <Button type="button" size="icon" variant="ghost" className="size-11 rounded-full" aria-label={`Previous ${title}`} disabled={!canScrollLeft} onClick={() => scroll(-1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <Button type="button" size="icon" variant="ghost" className="size-11 rounded-full" aria-label={`Next ${title}`} disabled={!canScrollRight} onClick={() => scroll(1)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
      <div
        ref={rowRef}
        onScroll={updateArrows}
        className="grid snap-x snap-mandatory grid-flow-col gap-[var(--poster-gap)] auto-cols-[calc((100%-(var(--poster-columns)-1)*var(--poster-gap))/var(--poster-columns))] overflow-x-auto [scrollbar-width:none] [&>*]:snap-start [--poster-columns:2] [--poster-gap:12px] sm:[--poster-columns:3] sm:[--poster-gap:16px] lg:[--poster-columns:4] xl:[--poster-columns:5]"
      >
        {loading
          ? Array.from({ length: 5 }, (_, index) => <MovieCardSkeleton key={index} />)
          : children}
      </div>
    </section>
  );
}
