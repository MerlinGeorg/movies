// src/api/tmdb.js
import { TMDB_API_KEY } from "@env";

export const BASE = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";
export const IMG_SIZE = "w185";

export async function fetchPopular() {
  try {
    const res = await fetch(`${BASE}/movie/popular?api_key=${TMDB_API_KEY}`, {
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    return await res.json();
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    throw error;
  }
}

export function buildImageUrl(path, size = IMG_SIZE) {
  return path ? `${IMG_BASE}/${size}${path}` : null;
}