import { fetchMovie, fetchTrending } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import MovieDetails from "@/components/MovieDetails";

export const revalidate = 86400; // refresh once a day

export async function generateStaticParams() {
  const trending = await fetchTrending();
  return (trending?.results ?? []).map((movie) => ({
    movieId: String(movie.id),
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ movieId: string }>;
}) {
  const { movieId } = await params;

  const movie = await fetchMovie(movieId);
  if (!movie) return notFound();

  return <MovieDetails movie={movie} />;
}
