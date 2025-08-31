import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'

const Movies = () => {
  return (
    <div className="relative mt-10 min-h-screen  overflow-hidden py-16 px-4 md:px-12 lg:px-32 xl:px-44">
      {/* Decorative Blur Circles */}
      <BlurCircle className="hidden md:block" left="-120px" top="10%" />
      <BlurCircle className="hidden md:block" right="-120px" top="30%" />
      <BlurCircle className="hidden md:block" bottom="-100px" left="20%" />
      <BlurCircle className="hidden md:block" bottom="-100px" right="20%" />

      <h1 className="text-3xl md:text-4xl font-extrabold text-white text-center mb-10 drop-shadow-lg tracking-tight">
        Now Showing
      </h1>

      {dummyShowsData.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 animate-fadeIn">
          {dummyShowsData.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <svg className="w-20 h-20 text-gray-400 mb-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2">No movies available</h2>
          <p className="text-gray-300 text-center max-w-md">
            Please check back later or explore other categories.
          </p>
        </div>
      )}
    </div>
  )
}

export default Movies