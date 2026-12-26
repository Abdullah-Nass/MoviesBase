import { fetchSearch } from "@/lib/tmdb";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const movies = await fetchSearch({ q, page: 1 });
  return Response.json(movies);
}
