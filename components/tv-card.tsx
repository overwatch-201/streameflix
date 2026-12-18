"use client";

import { useRef, useState } from "react";
import PosterCard from "./poster-card";
import TVInfoModal from "./tv-info-modal";

interface TVShow {
  id: number;
  name: string;
  poster_path: string;
  vote_average: number;
  first_air_date: string;
  overview: string;
  year?: string;
  release_date?: string;
}

interface TVCardProps {
  show: TVShow;
}

export default function TVCard({ show }: TVCardProps) {
  const infoButton = useRef<HTMLButtonElement>(null);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const year = (show.first_air_date || show.release_date)?.slice(0, 4) || show.year || "N/A";

  return (
    <>
      <PosterCard
        title={show.name}
        posterPath={show.poster_path}
        overview={show.overview}
        year={year}
        rating={show.vote_average}
        detailsHref={`/tv/${show.id}`}
        watchHref={`/tv/${show.id}/watch?season=1&episode=1`}
        infoButtonRef={infoButton}
        onInfo={() => setShowInfoModal(true)}
      />
      <TVInfoModal show={show} open={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          infoButton.current?.focus();
        }}
      />
    </>
  );
}
