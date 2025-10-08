// src/hooks/useMovies.js
import { useState, useEffect } from "react";
import { fetchPopular } from "../api/tmdb";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchPopular();
      setMovies(data.results || []);
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { movies, loading, error, refresh: load };
}
