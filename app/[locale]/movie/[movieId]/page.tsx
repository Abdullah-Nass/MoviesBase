import { fetchMovie } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import MovieDetails from "@/components/MovieDetails";

export default async function Page({
  params,
}: {
  params: Promise<{ movieId: string }>;
}) {
  const { movieId } = await params;

  const movie = await fetchMovie(movieId);

  if (!movie) {
    notFound();
  }

  return <MovieDetails movie={movie} />;
}
