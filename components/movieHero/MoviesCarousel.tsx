"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { movieType } from "@/types/tmdb";
import MovieHeroIndicator from "./MovieHeroIndicator";
import MovieHeroControl from "./MovieHeroControl";
import MovieHeroInfo from "./MovieHeroInfo";
import { useTranslations } from "use-intl";

interface MovieHeroProps {
  movies: movieType[];
  locale: string;
}

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

export default function MovieHero({ movies, locale }: MovieHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = useTranslations();
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const SWIPE_THRESHOLD = 50;

  const movie = movies[activeIndex];
  const isRTL = locale === "ar";

  const nextMovie = () => {
    setActiveIndex(
      (prev) => (prev + (isRTL ? -1 : 1) + movies.length) % movies.length,
    );
  };

  const previousMovie = () => {
    setActiveIndex(
      (prev) => (prev + (isRTL ? 1 : -1) + movies.length) % movies.length,
    );
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!swipeStart.current || !e.isPrimary) return;

    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;

    // ignore taps and mostly vertical gestures (page scrolling)
    if (movies.length <= 1) return;
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;

    if (dx < 0) nextMovie();
    else previousMovie();
  };

  useEffect(() => {
    if (isPaused || movies.length <= 1) return;

    const timeout = setTimeout(() => {
      setActiveIndex(
        (prev) => (prev + (isRTL ? -1 : 1) + movies.length) % movies.length,
      );
    }, 5000);

    return () => clearTimeout(timeout);
  }, [activeIndex, isPaused, movies.length, isRTL]);
  return (
    <section
      className="relative h-[600px] w-full touch-pan-y  overflow-hidden bg-zinc-950 md:h-[700px] select-none"
      onPointerEnter={(e) => e.pointerType === "mouse" && setIsPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setIsPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => (swipeStart.current = null)}
    >
      <div key={movie.id} className="absolute inset-0 animate-hero-fade">
        {movie.backdrop_path && (
          <Image
            src={`${IMAGE_BASE_URL}${movie.backdrop_path}`}
            alt={movie.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </div>

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/20" />

      <MovieHeroInfo
        title={t("hero.featured_movie")}
        key={`content-${movie.id}`}
        movie={movie}
      />
      {movies.length > 1 && (
        <MovieHeroControl
          locale={locale}
          nextMovie={nextMovie}
          previousMovie={previousMovie}
          nextMovieLabel={t("hero.nextMovie")}
          previousMovieLabel={t("hero.previousMovie")}
        />
      )}

      <MovieHeroIndicator
        movies={movies}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </section>
  );
}
