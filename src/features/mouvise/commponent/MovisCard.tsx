import type { Movie } from '../types/movise.type';
import { Link, useLocation } from 'react-router-dom';
import { MyListButton, toMyListItem } from '@/features/myList';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const location = useLocation();

  return (
    <article className="group relative overflow-hidden rounded-lg bg-card shadow-md transition-shadow duration-300 hover:shadow-lg">
      <Link
        to={`/details/movie/${movie.id}`}
        state={{
          from: `${location.pathname}${location.search}${location.hash}`,
        }}
        aria-label={`View details for ${movie.title}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : '/placeholder-movie.jpg'
          }
          alt={movie.title}
          loading="lazy"
          className="aspect-2/3 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="p-3">
          <h2 className="line-clamp-1 font-semibold">{movie.title}</h2>

          <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>{movie.release_date?.slice(0, 4)}</span>
            <span>⭐ {movie.vote_average.toFixed(1)}</span>
          </div>
        </div>
      </Link>
      <MyListButton
        item={toMyListItem(movie, 'movie')}
        className="absolute left-2 top-2 z-10 border border-white/10 bg-white/10 text-white hover:bg-signal-600 hover:text-white"
      />
    </article>
  );
}
