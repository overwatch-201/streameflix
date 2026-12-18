import TVCard from "./tv-card";
import PosterRow from "./poster-row";

interface TVShow {
  id: number;
  name: string;
  poster_path: string;
  vote_average: number;
  first_air_date: string;
  overview: string;
}

interface TVSectionProps {
  title: string;
  shows: TVShow[];
  loading?: boolean;
}

export default function TVSection({ title, shows, loading }: TVSectionProps) {
  return (
    <PosterRow title={title} itemCount={shows.length} loading={loading}>
      {shows.map((show) => <TVCard key={show.id} show={show} />)}
    </PosterRow>
  );
}
