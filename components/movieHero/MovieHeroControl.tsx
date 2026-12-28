import { ChevronLeft, ChevronRight } from "lucide-react";

type controlProps = {
  nextMovie: () => void;
  previousMovie: () => void;
  locale: string;
};
export default function MovieHeroControl({
  nextMovie,
  previousMovie,
  locale,
}: controlProps) {
  return (
    <>
      <button
        onClick={previousMovie}
        aria-label={locale === "ar" ? "Next movie" : "Previous movie"}
        className="hidden lg:block absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-3 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:left-6"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={nextMovie}
        aria-label={locale === "ar" ? "Previous movie" : "Next movie"}
        className="hidden lg:block absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-3 text-white backdrop-blur-md transition hover:bg-white hover:text-black md:right-6"
      >
        <ChevronRight size={26} />
      </button>
    </>
  );
}
