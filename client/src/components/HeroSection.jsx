import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import BlurCircle from "./BlurCircle";
import { dummyShowsData } from "../assets/assets";
import MovieCard from "./MovieCard";
import timeFormat from "../timeFormat";
import TrailerSection from "./TrailerSection";

const API_KEY = "22de56f0";
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=avengers`;

const slides = [
    {
    title: "Predator: Badlands",
    year: "2025",
    genre: "Action, Adventure, mistery",
    runtime: "1h 55m",
    plot: "A young Predator outcast from his clan finds an unlikely ally on his journey in search of the ultimate adversary.",
    rating: "7.0",
    background: "https://m.media-amazon.com/images/M/MV5BOGI4ZDI2NDYtYjBiYi00NzgwLTk1ZTAtYWQwNmY5OWUxNGYyXkEyXkFqcGc@._V1_FMjpg_UY3000_.jpg",
  },
  {
    title: "Ballerina",
    year: "2025",
    genre: "Action, Thriller, Crime",
    runtime: "169 min",
    plot: "An assassin trained in the traditions of the Ruska Roma organization sets out to seek revenge after her father's death.",
    rating: "6.9",
    background: "https://m.media-amazon.com/images/M/MV5BNzdhZmY2OTQtYWI4OC00ZThkLTlhZjAtNzE2YzRjM2Q5YjJlXkEyXkFqcGc@._V1_FMjpg_UY3000_.jpg",
  },
    {
    title: "Jurassic World: Rebirth",
    year: "2025",
    genre: "Action, Thriller, Adventure",
    runtime: "2h 15m",
    plot: "Zora Bennett leads a team of skilled operatives to the most dangerous place on Earth, an island research facility for the original Jurassic Park.",
    rating: "6.0",
    background: "https://m.media-amazon.com/images/M/MV5BMGM3ZmI3NzQtNzU5Yi00ZWI1LTg3YTAtNmNmNWIyMWFjZTBkXkEyXkFqcGc@._V1_FMjpg_UY3000_.jpg",
  },
  {
    title: "M3GAN 2.0",
    year: "2025",
    genre: "Cyber Thriller, Action, Sci-Fi",
    runtime: "2h 10m",
    plot: "Two years after M3GAN's rampage, her creator, Gemma, resorts to resurrecting her infamous creation in order to take down Amelia, the military-grade weapon who was built by a defense contract",
    rating: "6.1",
    background: "https://m.media-amazon.com/images/M/MV5BMzFmNjVjZWQtZjI5Zi00YThiLTg0ZWItZDdjYzhhZDE1NTE2XkEyXkFqcGc@._V1_FMjpg_UY3000_.jpg",
  },
  {
    title: "Mission: Impossible – The Final Reckoning",
    year: "2025",
    genre: "Action, Thriller",
    runtime: "2h 49m",
    plot: "Ethan Hunt and his IMF team track down a terrifying new weapon.",
    rating: "7.3",
    background: "https://image.tmdb.org/t/p/original/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
  },
  {
    title: "Weapons",
    year: "2025",
    genre: "Dark Comedy, Horror, Mystery",
    runtime: "2h 8m",
    plot: "When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance",
    rating: "7.8",
    background: "https://m.media-amazon.com/images/M/MV5BNDVhYzYyZGQtMjZiMC00ZDM3LWI3NTMtNmQzZGU5NmQyMWE4XkEyXkFqcGc@._V1_FMjpg_UY2048_.jpg",
  },
];

export default function HeroSection() {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        if (data.Search) {
          const detailedMovies = await Promise.all(
            data.Search.slice(0, 6).map(async (movie) => {
              const res2 = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=short`
              );
              const details = await res2.json();
              return { ...movie, ...details };
            })
          );
          setMovies(detailedMovies);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []);

  // Auto-slide every 3s
  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [movies]);

  const getHighResPoster = (posterUrl) => {
    if (!posterUrl || posterUrl === "N/A") return "/fallback.jpg";
    return posterUrl.replace(/(_SX\d+|_SY\d+).*\.jpg$/, "_V1_.jpg");
  };

  return (
    <div className="w-full bg-gradient-to-b from-black via-[#181818] to-[#111]">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] sm:h-[80vh] w-full overflow-hidden rounded-b-3xl shadow-2xl">
        {/* Decorative Blur Circles */}
        <BlurCircle className="hidden md:block" left="-120px" top="10%" />
        <BlurCircle className="hidden md:block" right="-120px" top="30%" />
        <BlurCircle className="hidden md:block" bottom="-100px" left="20%" />
        <BlurCircle className="hidden md:block" bottom="-100px" right="20%" />

        {/* Background Images */}
        <section className="relative h-[60vh] sm:h-[80vh] w-full overflow-hidden rounded-b-3xl shadow-2xl">
  {slides.map((slide, index) => (
    <div
      key={index}
      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
        index === current ? "opacity-100 z-10" : "opacity-0 z-0"
      }`}
    >
      <img
        src={slide.background}
        alt={slide.title}
        className="h-full w-full object-cover scale-110 opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />

      <div className="absolute left-1/2 -translate-x-1/2 sm:left-16 sm:translate-x-0 bottom-10 sm:bottom-20 text-white max-w-[95vw] sm:max-w-2xl px-4 sm:px-0">
        <h1 className="text-2xl sm:text-5xl font-extrabold mb-3 drop-shadow-lg tracking-tight">
          {slide.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-gray-200 mb-3 text-xs sm:text-base">
          <span className="bg-black/40 px-2 py-1 rounded">{slide.genre}</span>
          <span className="flex gap-1 items-center bg-black/40 px-2 py-1 rounded">
            <Calendar className="w-4 h-4" /> {slide.year}
          </span>
          <span className="flex gap-1 items-center bg-black/40 px-2 py-1 rounded">
            <Clock className="w-4 h-4" /> {slide.runtime}
          </span>
        </div>
        <p className="text-base sm:text-lg mb-6 line-clamp-3 text-gray-200 drop-shadow">
          {slide.plot}
        </p>
        <Link
          to={"/movies"}
          className="inline-flex gap-2 items-center px-6 py-3 bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 rounded-full font-semibold transition shadow-lg focus:ring-2 focus:ring-pink-400"
        >
          Explore more
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  ))}
</section>


        {/* Movie Info */}
        {slides[current] && (
          <div className="absolute left-1/2 -translate-x-1/2 sm:left-16 sm:translate-x-0 bottom-10 sm:bottom-20 text-white max-w-[95vw] sm:max-w-2xl px-4 sm:px-0">
            <h1 className="text-2xl sm:text-5xl font-extrabold mb-3 drop-shadow-lg tracking-tight">
              {slides[current].Title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-gray-200 mb-3 text-xs sm:text-base">
              <span className="bg-black/40 px-2 py-1 rounded">
                {slides[current].Genre}
              </span>
              <span className="flex gap-1 items-center bg-black/40 px-2 py-1 rounded">
                <Calendar className="w-4 h-4" /> {slides[current].Year}
              </span>
              <span className="flex gap-1 items-center bg-black/40 px-2 py-1 rounded">
                <Clock className="w-4 h-4" /> {slides[current].Runtime}
              </span>
            </div>
            <p className="text-base sm:text-lg mb-6 line-clamp-3 text-gray-200 drop-shadow">
              {slides[current].Plot}
            </p>
            <Link
              to={"/movies"}
              className="inline-flex gap-2 items-center px-6 py-3 bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 rounded-full font-semibold transition shadow-lg focus:ring-2 focus:ring-pink-400"
            >
              Explore more
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}

        {/* Controls */}
        <button
          aria-label="Previous movie"
          onClick={() =>
            setCurrent((prev) => (prev - 1 + movies.length) % movies.length)
          }
          className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 sm:p-3 rounded-full transition z-0 border border-white/10 focus:ring-2 focus:ring-pink-400"
        >
          <ChevronLeft size={28} className="text-white" />
        </button>
        <button
          aria-label="Next movie"
          onClick={() => setCurrent((prev) => (prev + 1) % movies.length)}
          className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 p-2 sm:p-3 rounded-full transition z-20 border border-white/10 focus:ring-2 focus:ring-pink-400"
        >
          <ChevronRight size={28} className="text-white" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {movies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full border-2 border-white transition-all duration-300 focus:ring-2 focus:ring-pink-400 ${
                idx === current ? "bg-white" : "bg-white/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* New Releases */}
      <section className="max-w-7xl mx-auto px-2 sm:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <BlurCircle right="" />
            <h2 className="text-white text-xl sm:text-2xl font-bold relative z-10 ml-2 tracking-tight">
              New Releases
            </h2>
          </div>
          <Link
            to={"/movies"}
            className="text-gray-300 group flex items-center gap-2 hover:text-white transition font-medium"
          >
            View All
            <ArrowRight className="group-hover:translate-x-1 transition w-5 h-5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {dummyShowsData.map((show) => (
            <MovieCard key={show._id} movie={show} />
          ))}
        </div>
      </section>
      <TrailerSection />
    </div>
  );
}