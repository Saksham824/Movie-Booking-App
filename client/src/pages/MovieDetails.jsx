import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { dummyDateTimeData, dummyShowsData } from "../assets/assets";
import BlurCircle from "../components/BlurCircle";
import { HeartIcon, PlayCircleIcon, StarIcon } from "lucide-react";
import timeFormat from "../timeFormat";
import DateSelect from "../components/DateSelect";
import MovieCard from "../components/MovieCard";
import Loading from "../components/Loading";

const MovieDetails = () => {
  const { id } = useParams();
  const [show, setShow] = useState(null);

  const getShow = async () => {
    const show = dummyShowsData.find((show) => show._id === id);
    if(show){
      setShow({
      movie: show,
      dateTime: dummyDateTimeData,
    });
    }
  };

  useEffect(() => {
    getShow();
  }, [id]);

  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  

  return show ? (
    <div className="px-6 md:px-16 lg:px-40 pt-30 md:pt-50">
      <div className="flex flex-col md:flex-row gap-8 mx-auto">
        <img
          src={show.movie.poster_path}
          alt=""
          className="max-md:mx-auto rounded-xl h-104 max-w-70 object-cover"
        />
        <div className="relative flex flex-col gap-3">
          <BlurCircle top="-100px" left="-100px" />
          <p className="text-[#f84565]">
            <span className="text-white">Language:</span> English
          </p>
          <h1 className="text-4xl text-white font-semibold max-w-96 ">
            {show.movie.title}
          </h1>
          <div className="flex items-center gap-2 text-gray-300">
            <StarIcon className="w-5 h-5 text-[#f84565] fill-[#f84565]" />
            {show.movie.vote_average.toFixed(1)} Ratings{" "}
          </div>
          <p className="text-gray-400 mt-2 text-sm leading-tight max-w-xl">
            {show.movie.overview}
          </p>
          <p className="text-white">
            {timeFormat(show.movie.runtime)} •{" "}
            {show.movie.genres.map((genre) => genre.name).join(",")} •{" "}
            {show.movie.release_date.split("-")[0]}
          </p>
          <div className="text-white flex items-center flex-wrap gap-4 mt-4">
            <Link to={`/trailers/${show.movie._id}`} className="flex items-center gap-2 px-7 py-3 text-sm bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium cursor-pointer active:scale-95">
              <PlayCircleIcon className="w-5 h-5" />
              Watch Trailer
            </Link>
            <a
              href="#dateSelect"
              className="bg-[#f84565] px-10 py-3 text-sm hover:bg-[#d63854] transition rounded-md font-medium cursor-pointer active:scale-95"
            >
              Buy Tickets
            </a>
            <button className="bg-gray-700 p-2.5 rounded-full transition cursor-pointer active:scale-95">
              <HeartIcon className={`w-5 h-5`} />
            </button>
          </div>
        </div>
      </div>
      <p className="text-white text-lg font-medium mt-20">Movie Casts</p>
      <div className="overflow-x-auto no-scrollbar mt-8 pb-4">
        <div className="flex items-center gap-4 w-max px-4">
          {show.movie.casts.slice(0, 12).map((cast, index) => (
            <div className="flex flex-col items-center text-center" key={index}>
              <img
                src={cast.profile_path}
                className="rounded-full h-20 md:h-20 aspect-square object-cover"
                alt=""
              />
              <p className="text-white font-medium text-sm mt-3">{cast.name}</p>
            </div>
          ))}
        </div>
      </div>
      <DateSelect dateTime={show.dateTime} id={id} />
      <p className="text-lg text-white font-medium mt-20 mb-8">
        You may also like
      </p>
      <div onClick={scroll} className="grid grid-cols-2 mb-15 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
        {dummyShowsData.map((show) => (
          <MovieCard key={show._id} movie={show} />
        ))}
      </div>
      <div className="flex justify-center mt-8">
          <Link
            to={"/movies"}
            className="px-6 mb-8 py-2 bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 rounded-md font-semibold text-white shadow transition focus:ring-2 focus:ring-pink-400"
          >
            Show more
          </Link>
        </div>
    </div>
  ) : (
    <Loading/>
  );
};

export default MovieDetails;
