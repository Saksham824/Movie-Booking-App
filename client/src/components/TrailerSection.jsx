import React, { useState } from "react";
import BlurCircle from "./BlurCircle";
import { dummyTrailers } from "../assets/assets";
import { PlayCircleIcon } from "lucide-react";

const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);

  return (
    <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-44 py-16 sm:py-20 overflow-hidden">
      {/* Decorative Blur */}
      <BlurCircle top="-100px" right="-100px" />
      <BlurCircle top="-100px" left="-100px" />

      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight text-center">
        Trailers
      </h2>
      <p className="text-gray-300 text-center mb-8 max-w-2xl mx-auto">
        Watch the latest trailers and get a sneak peek at upcoming movies!
      </p>

      {/* Responsive Video */}
      <div className="flex justify-center">
        <div className="w-full max-w-3xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/80">
          <iframe
            src={currentTrailer.videoUrl}
            title="Movie Trailer"
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
        {dummyTrailers.map((trailer, idx) => {
          const isActive = trailer === currentTrailer;
          return (
            <button
              key={trailer.image}
              onClick={() => setCurrentTrailer(trailer)}
              className={`relative group rounded-lg overflow-hidden focus:outline-none transition-all duration-200
                ${isActive ? "ring-2 ring-pink-500 scale-105 shadow-xl" : "hover:scale-105 hover:shadow-lg"}
                `}
              tabIndex={0}
              aria-label={`Play trailer ${idx + 1}`}
            >
              <img
                src={trailer.image}
                alt={`Trailer ${idx + 1}`}
                className={`w-full h-32 sm:h-36 md:h-40 object-cover transition-all duration-200
                  ${isActive ? "brightness-90" : "brightness-75 group-hover:brightness-90"}
                `}
              />
              <div className={`absolute inset-0 flex items-center justify-center transition
                ${isActive ? "bg-black/30" : "bg-black/40 group-hover:bg-black/20"}
              `}>
                <PlayCircleIcon
                  className={`w-8 h-8 md:w-12 md:h-12 text-white drop-shadow-lg
                    ${isActive ? "text-pink-500" : ""}
                  `}
                  strokeWidth={1.6}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TrailerSection;