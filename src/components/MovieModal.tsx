import type { Movie } from "../types/movie";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  const imageBaseUrl = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-3xl rounded-xl bg-white p-5 shadow-lg relative">
        
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-xl font-bold text-gray-700"
        >
          ✕
        </button>

        {/* 포스터 */}
        <img
          src={`${imageBaseUrl}${movie.poster_path}`}
          alt={movie.title}
          className="w-full max-h-80 object-cover rounded-lg"
        />

        {/* 정보 */}
        <div className="mt-4 space-y-3">
          <h2 className="text-2xl font-extrabold">{movie.title}</h2>

          <p>개봉일: {movie.release_date}</p>
          <p>평점: {movie.vote_average}</p>
          <p>언어: {movie.original_language.toUpperCase()}</p>

          <p className="text-gray-700">{movie.overview}</p>
        </div>

        {/* IMDb 검색 버튼 */}
        <a
          href={`https://www.imdb.com/find?q=${movie.title}`}
          target="_blank"
          className="mt-6 inline-block rounded-lg bg-yellow-500 px-4 py-2 font-bold text-black"
        >
          IMDb에서 검색하기
        </a>
      </div>
    </div>
  );
}
