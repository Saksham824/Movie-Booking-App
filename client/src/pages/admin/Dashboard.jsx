import { ChartLineIcon, CircleDollarSignIcon, PlayCircleIcon, StarIcon, UserIcon } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { dummyDashboardData } from '../../assets/assets';
import Loading from '../../components/Loading';
import Title from '../../components/admin/Title';
import BlurCircle from '../../components/BlurCircle';
import dateFormat from '../../dateFormat';

const Dashboard = () => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [dashboardData, setDashboardData] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeShows: [],
    totalUser: 0
  });

  const [loading, setLoading] = useState(true);

  const dashboardCards = [
    { title: "Total Bookings", value: dashboardData.totalBookings || "0", icon: ChartLineIcon },
    { title: "Total Revenue", value: currency + (dashboardData.totalRevenue || "0"), icon: CircleDollarSignIcon },
    { title: "Active Shows", value: dashboardData.activeShows.length || "0", icon: PlayCircleIcon },
    { title: "Total Users", value: dashboardData.totalUser || "0", icon: UserIcon },
  ];

  const fetchDashboardData = async () => {
    setDashboardData(dummyDashboardData)
    setLoading(false)
  }

  useEffect(() => {
    fetchDashboardData();
  }, [])

  return !loading ? (
    <>
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <Title text1={"Admin"} text2={"Dashboard"} />
        <div className='relative mt-6'>
          <BlurCircle top='-100px' left='0' />
          <BlurCircle top='-100px' right='0' />
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
            {dashboardCards.map((card, index) => (
              <div
                key={index}
                className='flex items-center justify-between px-5 py-4 bg-[#f84565]/10 border border-[#f84565]/20 rounded-lg w-full shadow-sm hover:shadow-lg transition-shadow duration-300'
              >
                <div>
                  <h1 className='text-white font-semibold text-base md:text-lg'>{card.title}</h1>
                  <p className='text-2xl text-white font-bold mt-1'>{card.value}</p>
                </div>
                <card.icon className='w-8 h-8 text-white opacity-80' />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className='mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8 mb-10'>
        <BlurCircle bottom='-100px' left='0' />
        <BlurCircle bottom='-100px' right='0' />
        <p className='mb-6 text-xl text-white font-semibold'>Active Shows</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7'>
          {dashboardData.activeShows.map((show) => (
            <div
              className='rounded-xl overflow-hidden bg-[#f84565]/10 border border-[#f84565]/20 hover:-translate-y-1 transition duration-300 shadow-md'
              key={show._id}
            >
              <img src={show.movie.poster_path} alt={show.movie.title} className='w-full h-56 object-cover' />
              <div className="p-3 flex flex-col gap-1">
                <p className='font-semibold truncate text-white text-base'>{show.movie.title}</p>
                <div className='flex items-center justify-between'>
                  <span className='text-lg font-medium text-white'>{currency} {show.showPrice}</span>
                  <span className='flex items-center gap-1 text-sm text-yellow-400'>
                    <StarIcon className='w-4 h-4 fill-yellow-400' />
                    {show.movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <span className='text-xs text-gray-400'>{dateFormat(show.showDateTime)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  ) : (
    <Loading />
  );
}

export default Dashboard