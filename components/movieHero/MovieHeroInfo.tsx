import { Link } from "@/i18n/navigation";
import { movieType } from "@/types/tmdb";
import { Play, Star } from "lucide-react";
type InfoProps = {
  title: string;
  movie: movieType;
};
export default function MovieHeroInfo({ movie, title }: InfoProps) {
  return (
    <div className="relative z-10 flex h-full max-w-3xl flex-col justify-center px-6 pb-12 pt-20 md:px-16 lg:px-24">
      <div className="animate-hero-content">
        <span className="mb-5 inline-block rounded-md bg-green-700 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
          {title}
        </span>

        <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {movie.title}
        </h1>

        <div className="mb-5 flex flex-wrap items-center gap-4 text-sm text-zinc-300">
          <span className="flex items-center gap-1 font-semibold text-yellow-400">
            <Star size={16} fill="currentColor" />
            {movie.vote_average.toFixed(1)}
          </span>

          <span>{movie.release_date?.split("-")[0]}</span>

          {movie.runtime > 0 && <span>{movie.runtime} min</span>}
        </div>

        {/* Overview */}
        <p className="mb-8 line-clamp-3 max-w-xl text-sm leading-7 text-zinc-300 md:text-base">
          {movie.overview}
        </p>

        <Link
          href={`/movie/${movie.id}`}
          className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:bg-zinc-200 w-fit"
        >
          <Play size={18} fill="currentColor" />
          View Movie
        </Link>
      </div>
    </div>
  );
}
