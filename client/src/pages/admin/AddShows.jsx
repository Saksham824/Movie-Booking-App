import React, { useEffect, useState } from "react";
import Loading from "../../components/Loading";
import Title from "../../components/admin/Title";
import { dummyShowsData } from "../../assets/assets";
import { CheckIcon, StarIcon, CalendarPlus, X, DeleteIcon } from "lucide-react";
import { isConverter } from "../../lib/isConverter";
import BlurCircle from "../../components/BlurCircle";

const AddShows = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [dateTimeSelection, setDateTimeSelection] = useState({});
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [showPrice, setShowPrice] = useState("");

  const fetchNowPlayingMovies = async () => {
    setNowPlayingMovies(dummyShowsData);
  };

  useEffect(() => {
    fetchNowPlayingMovies();
  }, []);

  const handleDateTimeAdd = () => {
    if (!dateTimeInput) return;
    const [date, time] = dateTimeInput.split("T");
    if (!date || !time) return;
    setDateTimeSelection((prev) => {
      const times = prev[date] || [];
      if (!times.includes(time)) {
        return {
          ...prev,
          [date]: [...times, time],
        };
      }
      return prev;
    });
    setDateTimeInput("");
  };

  const handleRemoveTime = (date, time) => {
    setDateTimeSelection((prev) => {
      const filteredTimes = prev[date].filter((t) => t !== time);
      if (filteredTimes.length === 0) {
        const { [date]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [date]: filteredTimes };
    });
  };

  return nowPlayingMovies.length > 0 ? (
    <div className="mx-auto mt-12 max-w-7xl px-2 sm:px-4 lg:px-8 mb-10">
      <BlurCircle left="6"/>
      <BlurCircle right="0"/>
      <Title text1="Add" text2="Shows" />
      <div className="mt-10 mb-8 border-b border-gray-700 pb-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Now Playing Movies
        </h2>
        <p className="text-gray-400 mt-2">
          Select a movie to add showtimes and pricing.
        </p>
      </div>
      <div className="mt-4">
        <div
          className="
            grid 
            grid-cols-1 
            xs:grid-cols-2 
            sm:grid-cols-3 
            md:grid-cols-4 
            lg:grid-cols-5 
            gap-6
          "
        >
          {nowPlayingMovies.map((movie) => (
            <div
              key={movie.id}
              tabIndex={0}
              className={`relative group rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-gray-800 to-gray-900 transition-all duration-300 cursor-pointer border-2 ${
                selectedMovie === movie._id
                  ? "border-[#f84565] ring-4 ring-[#f84565]/30 scale-105"
                  : "border-gray-700 hover:scale-105 hover:shadow-[#f84565]/20 focus:scale-105"
              } focus:outline-none`}
              onClick={() => setSelectedMovie(movie._id)}
              aria-label={`Select ${movie.title}`}
            >
              <div className="aspect-[2/3] w-full">
                <img
                  src={movie.poster_path}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:brightness-75 transition duration-300"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/60 to-transparent px-3 py-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold text-base truncate">
                    {movie.title}
                  </span>
                  <span className="flex items-center gap-1 text-yellow-400">
                    <StarIcon className="w-4 h-4 fill-yellow-400" />
                    <span className="text-xs font-medium">
                      {movie.vote_average.toFixed(1)}
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-300">
                  <span>Votes: {isConverter(movie.vote_count)}</span>
                  <span>{movie.release_date}</span>
                </div>
              </div>
              {selectedMovie === movie._id && (
                <div className="absolute top-2 right-2 flex items-center justify-center bg-[#f84565] h-8 w-8 rounded-full shadow-lg animate-bounce">
                  <CheckIcon className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Show Price Section */}
      <div className="mt-12 border-b border-gray-700 pb-8">
        <label className="block text-white text-base font-semibold mb-3">
          Show Price
        </label>
        <div className="inline-flex items-center gap-2 border border-gray-600 px-4 py-2 rounded-md bg-gray-800 focus-within:ring-2 focus-within:ring-[#f84565] transition">
          <span className="text-gray-400 text-lg">{currency}</span>
          <input
            type="number"
            min={0}
            value={showPrice}
            onChange={(e) => setShowPrice(e.target.value)}
            placeholder="Enter price"
            className="bg-transparent outline-none text-white text-lg w-32 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Date & Time Section */}
      <div className="mt-10">
        <label className="block text-white text-base font-semibold mb-3">
          Select Date & Time
        </label>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 border border-gray-700 px-4 py-3 rounded-lg bg-gray-800 focus-within:ring-2 focus-within:ring-[#f84565] transition">
            <CalendarPlus className="w-5 h-5 text-[#f84565]" />
            <input
              type="datetime-local"
              value={dateTimeInput}
              onChange={(e) => setDateTimeInput(e.target.value)}
              className="bg-transparent outline-none text-white text-base placeholder-gray-500"
            />
          </div>
          <button
            onClick={handleDateTimeAdd}
            className="bg-[#f84565] hover:bg-[#f84565] transition text-white px-5 py-2 rounded-lg font-semibold shadow-lg flex items-center gap-2"
          >
            <CalendarPlus className="w-4 h-4" />
            Add Time
          </button>
        </div>
        {/* Display selected date-times */}
        {Object.keys(dateTimeSelection).length > 0 && (
          <div className="mt-8">
            <h4 className="text-[#f84565] font-semibold mb-4 text-lg tracking-wide flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#f84565]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M8 7V3M16 7V3M4 11h16M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Selected Showtimes
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(dateTimeSelection).map(([date, times]) => (
                <div
                  key={date}
                  className="bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-xl shadow-lg p-5 border border-[#f84565]/20"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <svg
                      className="w-5 h-5 text-[#f84565]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 7V3M16 7V3M4 11h16M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="font-bold text-white text-base tracking-wide">
                      {date}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {times.map((time) => (
                      <div
                        key={time}
                        className="flex items-center gap-2 bg-[#f84565]/10 border border-[#f84565]/30 text-[#f84565] px-4 py-1.5 rounded-md shadow transition hover:bg-[#f84565]/20"
                      >
                        <span className="font-mono text-sm text-[#f84565]">
                          {time}
                        </span>
                        <DeleteIcon width={20} onClick={() => handleRemoveTime(date, time)}
                          className="ml-1 text-[#f84565] hover:text-white transition-colors focus:outline-none"/>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <button className="mt-10 bg-[#f84656] hover:bg-[#f84656]/90 transition text-white px-6 py-3 cursor-pointer rounded-lg font-semibold shadow-lg">
          Add Shows
        </button>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default AddShows;
