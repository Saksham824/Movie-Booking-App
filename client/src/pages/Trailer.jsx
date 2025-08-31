import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Star,
  Heart,
  Video,
  Image,
  Plus,
  MapPin,
  PlayCircle,
  ChevronDown,
  Minus,
  Grid3X3,
  Share,
} from "lucide-react";
import { dummyShowsData } from "../assets/assets";
import BlurCircle from "../components/BlurCircle";
import timeFormat from "../timeFormat";

export default function TrailerPage() {
  const { id } = useParams();
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [movie, setMovie] = useState(null);

useEffect(() => {
  let show;

  if (id) {
    show = dummyShowsData.find((s) => s._id === id);
  } else {
    const randomIndex = Math.floor(Math.random() * dummyShowsData.length);
    show = dummyShowsData[randomIndex];
  }

  if (show) {
    setMovie(show);
  }
}, [id]);

const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }


  if (!movie) return <div className="text-white p-10">Loading...</div>;

  return (
    <div className="relative mt-15 min-h-screen bg-gradient-to-b from-black via-[#181818] to-[#111] text-white py-8 px-2 sm:px-6 md:px-10 overflow-x-hidden">
      <BlurCircle className="" />
      <BlurCircle right="0" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 🔹 Top Navigation + Popularity Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-700 pb-4 mb-8">
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            <span className="hover:underline cursor-pointer">Cast & crew</span>
            <span className="hover:underline cursor-pointer">Trivia</span>
            <span className="hover:underline cursor-pointer">FAQ</span>
            <span className="hover:underline cursor-pointer">IMDbPro</span>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white">
              <Grid3X3 size={16} />
              <span>All topics</span>
            </button>
            <button className="text-gray-300 hover:text-white">
              <Share size={16} />
            </button>
          </div>
        </div>

        {/* Popularity */}
        <div className="mt-4 absolute right-0">
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            POPULARITY
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-red-500">
              <Minus className="text-red-500" size={14} />
            </div>
            <span className="text-2xl font-bold">{movie.vote_count}</span>
            <div className="flex items-center text-gray-400">
              <ChevronDown size={16} />
              <span className="ml-1">{Math.floor(Math.random() * 100)}</span>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Poster */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative group">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
                {movie.title}
              </h1>
              <p className="text-gray-400 text-base sm:text-lg mb-4">
                {movie.release_date.split("-")[0]} • {timeFormat(movie.runtime)}
              </p>
              <img
                src={movie.poster_path}
                alt={movie.title}
                className="rounded-3xl h-100 shadow-2xl w-60 sm:w-80 lg:w-80 border-4 border-white/10 group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Trailer Video */}
          <div className="lg:col-span-2 w-full">
            <div className="relative rounded-3xl mt-25 overflow-hidden shadow-2xl border-2 border-white/10 bg-black/40 backdrop-blur-md">
              <video
                controls
                className="w-full h-60 sm:h-80 md:h-100 rounded-3xl"
                poster={movie.backdrop_path}
              >
                <source src={movie.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-5 px-2">
              <div className="flex items-center gap-1 text-yellow-400 font-semibold">
                <Star className="w-5 h-5" />{" "}
                <span>{movie.vote_average.toFixed(1)}/10</span>
              </div>
              <div className="flex items-center gap-1 text-red-400 font-semibold">
                <Heart className="w-5 h-5" /> <span>{movie.vote_count}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <Video className="w-5 h-5" /> <span>1 Video</span>
              </div>
              <div className="flex items-center gap-1 text-gray-300">
                <Image className="w-5 h-5" /> <span>99+ Photos</span>
              </div>
            </div>
          </div>
        </div>

        {/* Movie Info */}
        <div className="mt-12 relative">
          <div className="flex flex-wrap gap-2 mt-2">
            {movie.genres.map((g) => (
              <span
                key={g.id}
                className="bg-gray-800 px-4 py-1 rounded-full text-xs border border-gray-700"
              >
                {g.name}
              </span>
            ))}
          </div>

          <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
            {movie.overview}
          </p>

          <div className="mt-6 space-y-2 text-sm sm:text-base">
            <p>
              <span className="font-semibold">Tagline: </span>
              <span className="italic text-gray-400">{movie.tagline}</span>
            </p>
          </div>

          {/* Watchlist + Showtime */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <div className="flex-1">
              <div className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700/50 text-center shadow-lg">
                <div className="text-xs text-gray-400 uppercase mb-2">
                  In Theaters
                </div>
                <button className="w-14 h-14 sm:w-16 sm:h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto hover:bg-white/20 transition">
                  <MapPin className="w-6 h-6" />
                </button>
                <div className="text-sm text-blue-400 mt-2 hover:text-blue-300 cursor-pointer">
                  See showtimes
                </div>
              </div>
            </div>

            <div className="flex-1 flex items-center">
              <button
                onClick={() => setIsInWatchlist(!isInWatchlist)}
                className={`w-full py-4 px-6 rounded-2xl font-semibold shadow-lg transition-all flex flex-col items-center ${
                  isInWatchlist
                    ? "bg-gradient-to-r from-red-600 to-red-700 text-white"
                    : "bg-gradient-to-r from-red-400 to-red-500 text-black"
                }`}
              >
                <div className="flex items-center justify-center gap-2 text-lg">
                  <Plus className="w-5 h-5" />
                  <span>
                    {isInWatchlist ? "Added to Watchlist" : "Add to Watchlist"}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Other Trailers */}
        <div className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">More Trailers</h2>
          <div onClick={scroll} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {dummyShowsData
              .filter((m) => m._id !== movie._id)
              .map((trailer) => (
                <Link
                to={`/trailers/${trailer._id}`}
                  key={trailer._id}
                  className="relative cursor-pointer group rounded-xl overflow-hidden shadow-lg border border-white/10 hover:scale-105 transition-transform"
                >
                  <img
                    src={trailer.poster_path}
                    alt={trailer.title}
                    className="w-full h-28 sm:h-32 md:h-36 object-cover group-hover:opacity-80 transition"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                    <PlayCircle size={40} />
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
