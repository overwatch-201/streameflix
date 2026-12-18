"use client";

import { useState, type Ref } from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, Play, Star } from "lucide-react";

export const placeholderImage = "/default_poster.jpg";

interface PosterCardProps {
  title: string;
  posterPath: string | null;
  overview: string;
  year: string | number;
  rating: number;
  detailsHref: string;
  watchHref: string;
  infoButtonRef: Ref<HTMLButtonElement>;
  onInfo: () => void;
}

const actionClass =
  "grid size-11 place-items-center rounded-full bg-black/75 text-white transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function PosterCard({
  title,
  posterPath,
  overview,
  year,
  rating,
  detailsHref,
  watchHref,
  infoButtonRef,
  onInfo,
}: PosterCardProps) {
  const [failedPath, setFailedPath] = useState<string | null>(null);
  const posterUrl = posterPath?.startsWith("/") && posterPath !== placeholderImage && posterPath !== failedPath
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : placeholderImage;

  return (
    <article className="group/poster min-w-0">
      <div className="relative isolate aspect-[2/3] overflow-hidden rounded-lg bg-neutral-900 ring-1 ring-white/10 ring-inset">
        <Link
          href={detailsHref}
          aria-label={title}
          prefetch={false}
          className="absolute inset-0 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
        >
          <Image
            src={posterUrl}
            alt=""
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover"
            onError={() => setFailedPath(posterPath)}
          />
          {overview && (
            <div
              data-poster-description
              className="absolute inset-0 hidden items-center bg-black/85 px-3 pt-4 pb-16 opacity-0 sm:px-5 motion-safe:transition-opacity pointer-fine:flex group-hover/poster:opacity-100"
            >
              <p className="line-clamp-5 text-xs leading-relaxed text-white sm:line-clamp-6 sm:text-sm">{overview}</p>
            </div>
          )}
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/95 to-transparent px-3 pt-8 pb-2 text-xs font-semibold text-white">
          <span>{year}</span>
          {rating > 0 && (
            <span className="flex items-center gap-1" aria-label={`Rating ${rating.toFixed(1)} out of 10`}>
              <Star className="size-3 fill-amber-300 text-amber-300" aria-hidden="true" />
              {rating.toFixed(1)}
            </span>
          )}
        </div>
        <button ref={infoButtonRef} type="button" aria-label={`More info about ${title}`} aria-haspopup="dialog" onClick={onInfo} className={`absolute top-1 right-1 z-20 cursor-pointer ${actionClass}`}>
          <Info className="size-4" aria-hidden="true" />
        </button>
        <Link href={watchHref} prefetch={false} aria-label={`Watch ${title}`} className={`absolute bottom-8 left-1/2 z-20 -translate-x-1/2 ${actionClass} pointer-fine:opacity-0 group-hover/poster:opacity-100 focus-visible:opacity-100`}>
          <Play className="size-4 fill-current" aria-hidden="true" />
        </Link>
      </div>
      <h3 className="mt-2 truncate text-sm font-semibold text-white" title={title}>{title}</h3>
    </article>
  );
}
