// src/hooks/useMovies.js
import { useState, useEffect, useCallback } from "react";
import { fetchPopular } from "../api/tmdb";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPopular();
      setMovies(data.results || []);
    } catch (e) {
      setError(e.message || "Failed to load movies");
      console.error("Error fetching movies:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { movies, loading, error, refresh: load };
}