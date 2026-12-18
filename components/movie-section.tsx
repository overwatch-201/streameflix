import MovieCard from "./movie-card";
import PosterRow from "./poster-row";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  release_date: string;
  overview: string;
}

interface MovieSectionProps {
  title: string;
  movies: Movie[];
  loading?: boolean;
}

export default function MovieSection({ title, movies, loading }: MovieSectionProps) {
  return (
    <PosterRow title={title} itemCount={movies.length} loading={loading}>
      {movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
    </PosterRow>
  );
}
