import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';
import dateFormat from '../../dateFormat';

const ListShows = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  const getAllShows = async () => {
    try {
      setShows([{
        movie: dummyShowsData[0],
        showDataTime: "2025-06-30T02:30:00.000Z",
        showPrice: 59,
        occupiedSeats: {
          A1: "user_1",
          B1: "user_2",
          C1: "user_3"
        }
      }]);
      setLoading(false);
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllShows()
  }, [])

  return !loading ? (
    <div className="mx-auto mt-12 max-w-5xl px-2 sm:px-4 lg:px-8 mb-10">
      <Title text1="List" text2="Shows" />
      <div className="mt-8 bg-[#f84565]/20 rounded-2xl shadow-2xl p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">All Shows</h2>

        {/* Table for desktop / md+ */}
        <div className="hidden md:block overflow-x-auto rounded-lg">
          <table className="min-w-full text-sm text-left">
            <thead>
              <tr className="bg-[#f84565]/30 text-white sticky top-0 z-10">
                <th className="p-4 font-semibold">Movie Name</th>
                <th className="p-4 font-semibold">Show Time</th>
                <th className="p-4 font-semibold">Total Bookings</th>
                <th className="p-4 font-semibold">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {shows.map((show, index) => (
                <tr
                  key={index}
                  className="border-b border-[#f84565]/10 even:bg-[#f84565]/10 bg-[#f84565]/20 transition"
                >
                  <td className="p-4 flex items-center gap-3 min-w-[160px]">
                    <img
                      src={show.movie.poster_path}
                      alt={show.movie.title}
                      className="w-10 h-14 object-cover rounded shadow-md border border-gray-700"
                    />
                    <span className="font-medium text-white">{show.movie.title}</span>
                  </td>
                  <td className="p-4 min-w-[140px] text-gray-200 font-mono">
                    {dateFormat(show.showDataTime)}
                  </td>
                  <td className="p-4 min-w-[100px]">
                    <span className="inline-block bg-pink-600/80 text-white px-3 py-1 rounded-full font-semibold shadow">
                      {Object.keys(show.occupiedSeats).length}
                    </span>
                  </td>
                  <td className="p-4 min-w-[120px]">
                    <span className="inline-block bg-green-600/80 text-white px-3 py-1 rounded-full font-semibold shadow">
                      {currency}{Object.keys(show.occupiedSeats).length * show.showPrice}
                    </span>
                  </td>
                </tr>
              ))}
              {shows.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center text-gray-400 py-8">
                    No shows found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Card layout for mobile */}
        <div className="grid gap-4 md:hidden">
          {shows.length > 0 ? (
            shows.map((show, index) => (
              <div
                key={index}
                className="bg-[#f84565]/30 p-4 rounded-xl shadow-md border border-[#f84565]/20 flex flex-col gap-3"
              >
                {/* Movie + poster */}
                <div className="flex items-center gap-3">
                  <img
                    src={show.movie.poster_path}
                    alt={show.movie.title}
                    className="w-12 h-16 object-cover rounded shadow-md border border-gray-700"
                  />
                  <h3 className="text-white font-semibold">{show.movie.title}</h3>
                </div>

                {/* Show time */}
                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">Show Time:</span>
                  <span>{dateFormat(show.showDataTime)}</span>
                </div>

                {/* Bookings */}
                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">Total Bookings:</span>
                  <span className="bg-pink-600/80 text-white px-3 py-1 rounded-full font-semibold shadow text-xs">
                    {Object.keys(show.occupiedSeats).length}
                  </span>
                </div>

                {/* Earnings */}
                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">Earnings:</span>
                  <span className="bg-green-600/80 text-white px-3 py-1 rounded-full font-semibold shadow text-xs">
                    {currency}{Object.keys(show.occupiedSeats).length * show.showPrice}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400">No shows found.</p>
          )}
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  )
}

export default ListShows
