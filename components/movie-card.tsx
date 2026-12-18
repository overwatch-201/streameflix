"use client";

import { useRef, useState } from "react";
import PosterCard from "./poster-card";
import MovieInfoModal from "./movie-info-modal";

export { placeholderImage } from "./poster-card";

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  overview: string;
  year?: string;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const infoButton = useRef<HTMLButtonElement>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const year = movie.release_date?.slice(0, 4) || movie.year || "N/A";

  return (
    <>
      <PosterCard
        title={movie.title}
        posterPath={movie.poster_path}
        overview={movie.overview}
        year={year}
        rating={movie.vote_average}
        detailsHref={`/movie/${movie.id}`}
        watchHref={`/movie/${movie.id}/watch`}
        infoButtonRef={infoButton}
        onInfo={() => setShowInfoModal(true)}
      />
      <MovieInfoModal movie={{ ...movie, poster_path: movie.poster_path ?? "" }} open={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          infoButton.current?.focus();
        }}
      />
    </>
  );
}
