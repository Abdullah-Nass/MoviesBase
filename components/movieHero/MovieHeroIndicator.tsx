import { movieType } from "@/types/tmdb";

type IndicatorProps = {
  movies: movieType[];
  setActiveIndex: (index: number) => void;
  activeIndex: number;
};

export default function MovieHeroIndicator({
  movies,
  activeIndex,
  setActiveIndex,
}: IndicatorProps) {
  return (
    <div className="flex absolute bottom-8 right-8 z-20  gap-2 md:right-16">
      {movies.map((item, index) => (
        <button
          key={item.id}
          onClick={() => setActiveIndex(index)}
          aria-label={`Go to slide ${index + 1}`}
          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
            index === activeIndex
              ? "w-8 bg-green-500"
              : "w-3 bg-white/40 hover:bg-white"
          }`}
        />
      ))}
    </div>
  );
}
