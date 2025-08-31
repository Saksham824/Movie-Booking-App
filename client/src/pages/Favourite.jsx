import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'

const Favourite = () => {
  return dummyShowsData.length > 0 ?(
    <div className='mt-30 relative mb-60 px-6 md:px-16 lg:px-40 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle left='0'/>
      <BlurCircle right='0'/>
      <BlurCircle bottom='50px' right='50px'/>
      <BlurCircle bottom='50px' left='50px'/>
      <h1 className='text-lg text-white md:ml-10 font-medium my-4'>Your Favourite Movies</h1>
      <div className='flex flex-wrap max-sm:justify-center gap-8'>
        {dummyShowsData.map((movie)=>(
          <MovieCard key={movie._id} movie={movie}/>
        ))}
      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center h-screen'>
      <h1 className='text-3xl font-bold text-center'>No movies available</h1>
    </div>
  )
}

export default Favourite
