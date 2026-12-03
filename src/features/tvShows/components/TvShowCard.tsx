import { Link, useLocation } from 'react-router-dom';
import type { TvShow } from '../types/tvShows.type';
import { MyListButton, toMyListItem } from '@/features/myList';

interface TvShowCardProps {
  show: TvShow;
}

export function TvShowCard({ show }: TvShowCardProps) {
  const location = useLocation();

  return (
    <article className="group relative overflow-hidden rounded-lg">
      <Link
        to={`/details/tv/${show.id}`}
        state={{
          from: `${location.pathname}${location.search}${location.hash}`,
        }}
        aria-label={`View details for ${show.name}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={
            show.poster_path
              ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
              : '/placeholder.png'
          }
          alt={show.name}
          loading="lazy"
          className="aspect-2/3 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="mt-2">
          <h2 className="font-semibold">{show.name}</h2>

          <p className="text-sm text-muted-foreground">
            {show.first_air_date?.slice(0, 4) || 'Unknown'}
          </p>

          <p className="text-sm">⭐ {show.vote_average.toFixed(1)}</p>
        </div>
      </Link>
      <MyListButton
        item={toMyListItem(show, 'tv')}
        className="absolute left-2 top-2 z-10 border border-white/10 bg-white/10 text-white hover:bg-signal-600 hover:text-white hover:cursor-pointer"
      />
    </article>
  );
}
