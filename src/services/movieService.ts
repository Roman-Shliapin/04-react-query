import axios from "axios";

import type { Movie } from "../types/movie";

interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

interface MovieResponse {
  results: Movie[];
  total_pages: number;
}

export const fetchMovies = async (query: string, page: number): Promise<MovieResponse> => {
    const BASE_URL = "https://api.themoviedb.org/3/search/movie";
    const ACCESS_TOKEN = import.meta.env.VITE_TMDB_TOKEN;
    const response = await axios.get<TMDBResponse>(BASE_URL, {
      params: {
        query: query,
        include_adult: false,
        language: "en-US",
        page: page,
      },
      headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
          accept: 'application/json',
      }
    });
  
    
    return {
      results: response.data.results,
      total_pages: response.data.total_pages
    };
    
    
  
  };