import { useCallback, useMemo, useState } from "react";
import MovieFilter from "../components/MovieFilter";
import MovieList from "../components/MovieList";
import useFetch from "../hooks/useFetch";
import MovieModal from "../components/MovieModal";
import type { MovieFilters, MovieResponse } from "../types/movie";
import type { Movie } from "../types/movie";

export default function HomePage() {
    const [filters, setFilters] = useState<MovieFilters>({
        query: "어벤져스",
        include_adult: false,
        language: "ko-KR",
    });

    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const axiosRequestConfig = useMemo(
        () => ({
            params: filters,
        }),
        [filters]
    );

    const { data, error, isLoading } = useFetch<MovieResponse>(
        "/search/movie",
        axiosRequestConfig
    );

    const handleMovieFilters = useCallback(
        (filters: MovieFilters) => {
            setFilters(filters);
        },
        [setFilters]
    );

    const handleSelectMovie = useCallback((movie: Movie) => {
        setSelectedMovie(movie);
        setIsModalOpen(true);
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="container">
            <MovieFilter onChange={handleMovieFilters} />

            {isLoading ? (
                <div>로딩 중...</div>
            ) : (
                <MovieList
                    movies={data?.results || []}
                    onSelectMovie={handleSelectMovie}
                />
            )}

            {isModalOpen && selectedMovie && (
                <MovieModal
                    movie={selectedMovie}
                    onClose={() => setIsModalOpen(false)}
                />
            )}
        </div>
    );
}
