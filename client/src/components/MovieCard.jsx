import { StarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import timeFormat from '../timeFormat';

const fallbackImg = "/fallback.jpg";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  // Fallback for missing images
  const poster = movie.backdrop_path && movie.backdrop_path !== "N/A"
    ? movie.backdrop_path
    : fallbackImg;

    const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div
    onClick={scroll}
      className="flex flex-col justify-between bg-gradient-to-br from-[#23233b] via-[#18181b] to-[#23233b] rounded-2xl shadow-xl border border-[#23233b]/40 hover:border-pink-500/40 transition-all duration-200 w-full max-w-xs mx-auto p-3 sm:p-4 group focus-within:ring-2 focus-within:ring-pink-500"
    >
      <div
        className="relative cursor-pointer outline-none"
        onClick={() => navigate(`/movies/${movie._id}`)}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${movie.title || "movie"}`}
        onKeyDown={e => (e.key === "Enter" || e.key === " ") && navigate(`/movies/${movie._id}`)}
      >
        <img
          src={poster}
          alt={movie.title || "Movie Poster"}
          className="rounded-xl w-full h-44 sm:h-56 md:h-64 object-cover object-center transition-transform duration-300 group-hover:scale-105 group-focus:scale-105 group-hover:brightness-90 group-focus:brightness-90"
          loading="lazy"
        />
        {/* Overlay for hover/focus effect */}
        <div className="absolute inset-0 rounded-xl bg-black/20 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition" />
      </div>

      <div className="flex flex-col gap-1 mt-3">
        <p className="font-bold text-white text-base sm:text-lg md:text-xl truncate">{movie.title || "Untitled Movie"}</p>
        <p className="text-gray-400 text-xs sm:text-sm md:text-base truncate">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : "Year N/A"} &middot;{" "}
          {movie.genres?.length
            ? movie.genres.slice(0, 2).map((genre) => genre.name).join(" | ")
            : "Genre N/A"} &middot;{" "}
          {movie.runtime ? timeFormat(movie.runtime) + " min" : "Runtime N/A"}
        </p>
      </div>

      <div className="flex items-center justify-between mt-4 pb-2">
        <button
          onClick={() => navigate(`/movies/${movie._id}`)}
          className="px-4 py-2 text-xs sm:text-sm rounded-full font-semibold bg-gradient-to-r from-pink-600 to-red-500 hover:from-pink-700 hover:to-red-600 focus:ring-2 focus:ring-pink-400 text-white shadow-lg transition-all duration-200 outline-none"
        >
          View details
        </button>
        <span className="flex items-center gap-1 text-sm font-semibold text-yellow-400 bg-black/70 px-3 py-1 rounded-full shadow border border-yellow-400/30">
          <StarIcon className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          {movie.vote_average ? movie.vote_average.toFixed(1) : "?"}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;