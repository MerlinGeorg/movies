// src/api/tmdb.js
import { TMDB_API_KEY } from "@env";

export const BASE = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";
export const IMG_SIZE = "w185";
//export const API_KEY = process.env.TMDB_API_KEY;

// console.log("API_KEY: ", TMDB_API_KEY)

export async function fetchPopular() {
  const res = await fetch(`${BASE}/movie/popular?api_key=${TMDB_API_KEY}`);
  if (!res.ok) throw new Error("Failed to fetch movies");
  return res.json(); // returns { results: [] }
}

export function buildImageUrl(path, size = IMG_SIZE) {
  return path ? `${IMG_BASE}/${size}${path}` : undefined;
}
