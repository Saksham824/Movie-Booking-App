import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';
import dateFormat from '../../dateFormat';
import BlurCircle from '../../components/BlurCircle';

const ListBookings = () => {
  const [loading, setLoading] = useState(true)
  const [bookings, setBookings] = useState([]);
  const currency = import.meta.env.VITE_CURRENCY;

  const getAllBookings = async () => {
    setBookings(dummyBookingData)
    setLoading(false);
  }

  useEffect(() => {
    getAllBookings()
  }, [])

  return !loading ? (
    <div className="mx-auto mt-12 max-w-5xl px-2 sm:px-4 lg:px-8 mb-10">
      <BlurCircle top='25px' left='200px'/>
      <BlurCircle right='0'/>
      <Title text1="List" text2="Bookings" />

      <div className="mt-8 bg-[#f84565]/20 rounded-2xl shadow-2xl p-6 border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">All Bookings</h2>

        {/* Table for md+ screens */}
        <div className="hidden md:block overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className=''>
              <tr className="bg-[#f84565]/30 r text-white sticky top-0 z-10">
                <th className="p-4 font-semibold pl-5">User Name</th>
                <th className="p-4 font-semibold">Movie</th>
                <th className="p-4 font-semibold">Show Time</th>
                <th className="p-4 font-semibold">Seats</th>
                <th className="p-4 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-[#f84565]/10 even:bg-[#f84565]/10 bg-[#f84565]/20 transition"
                >
                  <td className="p-4 min-w-[120px] pl-5 font-medium text-white">
                    {item.user.name}
                  </td>
                  <td className="p-4 min-w-[180px] flex items-center gap-3">
                    <img
                      src={item.show.movie.poster_path}
                      alt={item.show.movie.title}
                      className="w-10 h-14 object-cover rounded shadow-md border border-gray-700"
                    />
                    <span className="font-medium text-white">{item.show.movie.title}</span>
                  </td>
                  <td className="p-4 min-w-[140px] text-gray-200 font-mono">
                    {dateFormat(item.show.showDateTime)}
                  </td>
                  <td className="p-4 min-w-[100px]">
                    <span className="inline-block bg-pink-600/80 text-white px-3 py-1 rounded-full font-semibold shadow">
                      {Object.keys(item.bookedSeats).map(seat => item.bookedSeats[seat]).join(", ")}
                    </span>
                  </td>
                  <td className="p-4 min-w-[120px]">
                    <span className="inline-block bg-green-600/80 text-white px-3 py-1 rounded-full font-semibold shadow">
                      {currency}{item.amount}
                    </span>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center text-gray-400 py-8">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 md:hidden">
          {bookings.length > 0 ? (
            bookings.map((item, index) => (
              <div
                key={index}
                className="bg-[#f84565]/30 p-4 rounded-xl shadow-md border border-[#f84565]/20 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.show.movie.poster_path}
                    alt={item.show.movie.title}
                    className="w-12 h-16 object-cover rounded shadow-md border border-gray-700"
                  />
                  <div>
                    <h3 className="text-white font-semibold">{item.show.movie.title}</h3>
                    <p className="text-sm text-gray-300">{dateFormat(item.show.showDateTime)}</p>
                  </div>
                </div>

                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">User:</span>
                  <span>{item.user.name}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">Seats:</span>
                  <span className="bg-pink-600/80 text-white px-3 py-1 rounded-full font-semibold shadow text-xs">
                    {Object.keys(item.bookedSeats).map(seat => item.bookedSeats[seat]).join(", ")}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-gray-200">
                  <span className="font-medium text-white">Amount:</span>
                  <span className="bg-green-600/80 text-white px-3 py-1 rounded-full font-semibold shadow text-xs">
                    {currency}{item.amount}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400">No bookings found.</p>
          )}
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  )
}

export default ListBookings
