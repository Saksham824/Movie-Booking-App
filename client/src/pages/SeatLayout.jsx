import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { assets, dummyDateTimeData, dummyShowsData } from "../assets/assets";
import Loading from "../components/Loading";
import { ArrowRight, ClockIcon } from "lucide-react";
import isoTimeFormat from "../lib/isoTimeFormat";
import BlurCircle from "../components/BlurCircle";
import { toast } from "react-hot-toast";

const SeatLayout = () => {
  const groupRows = [
    ["A", "B"],
    ["C", "D"],
    ["E", "F"],
    ["G", "H"],
    ["I", "J"],
  ];
  const { id, date } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const [show, setShow] = useState(null);
  const navigate = useNavigate();

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast("Please select a time first");
    }
    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast("You can select only 5 seats");
    }
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((seat) => seat !== seatId)
        : [...prev, seatId]
    );
  };

  const renderSeats = (row, count = 9) => {
    return (
      <div key={row} className="flex gap-2 mt-2 justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: count }, (_, i) => {
            const seatId = `${row}${i + 1}`;
            return (
              <button
                key={seatId}
                onClick={() => handleSeatClick(seatId)}
                className={`w-9 h-9 rounded-lg border border-[#f84565]/60 font-semibold transition-all duration-150
                  flex items-center justify-center shadow-sm
                  ${
                    selectedSeats.includes(seatId)
                      ? "bg-[#f84565] text-white scale-110 shadow-lg"
                      : "bg-white/10 text-gray-200 hover:bg-[#f84565]/30 hover:text-white"
                  }
                  focus:outline-none focus:ring-2 focus:ring-[#f84565]/60
                `}
              >
                {seatId}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const getShow = async () => {
    const show = dummyShowsData.find((show) => show._id === id);
    if (show) {
      setShow({
        movie: show,
        dateTime: dummyDateTimeData,
      });
    }
  };

  useEffect(() => {
    getShow();
  }, [id]);

  return show ? (
    <div className="relative min-h-screen  flex flex-col md:flex-row px-2 md:px-8 lg:px-24 py-8 md:py-16">
      {/* Left Section */}
      <aside className="w-full md:w-72 mt-20 bg-white/5 border border-[#f84565]/20 rounded-2xl py-8 px-4 md:py-12 md:px-6 h-max md:sticky md:top-24 shadow-lg mb-8 md:mb-0 md:mr-8">
        <h2 className="text-xl ml-8 text-white font-bold mb-6 text-center md:text-left">
          Available Timings
        </h2>
        <div className="space-y-2">
          {show.dateTime[date].map((item) => (
            <div
              onClick={() => setSelectedTime(item)}
              key={item.time}
              className={`flex justify-center items-center gap-3 py-2 px-4 rounded-lg cursor-pointer transition-all
                ${
                  selectedTime?.time === item.time
                    ? "bg-[#f84565] text-white shadow"
                    : "hover:bg-[#f84565]/20 text-gray-200"
                }
              `}
            >
              <ClockIcon className="w-5 h-5" />
              <span className="text-base">{isoTimeFormat(item.time)}</span>
            </div>
          ))}
        </div>
      </aside>

      {/* Right Section */}
      <main className="relative mt-10 flex-1 flex flex-col items-center justify-start">
        <BlurCircle top="-100px" left="-100px" />
        <BlurCircle bottom="0" right="0" />
        <h1 className="text-white text-3xl font-bold mb-4 text-center">
          Select your seat
        </h1>
        <div className="w-full flex flex-col items-center mb-6">
          <img
            src={assets.screenImage}
            alt="screen"
            className="w-3/4 max-w-xs md:max-w-md mx-auto mb-2"
          />
          <p className="text-gray-300 text-center">Screen Side</p>
        </div>
        {/* Seat Grid */}
        <div className="w-full flex flex-col items-center gap-6">
          {/* Top Rows */}
          <div className="grid grid-cols-2 gap-8 md:gap-4 w-full max-w-2xl">
            {groupRows[0].map((row) => renderSeats(row))}
          </div>
          {/* Remaining Rows */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 w-full max-w-2xl">
            {groupRows.slice(1).flat().map((row) => renderSeats(row))}
          </div>
        </div>
        {/* Selected Seats Info */}
        <div className="mt-8 flex flex-col items-center">
          <span className="text-gray-300 text-sm mb-2">
            Selected Seats:
          </span>
          <div className="flex flex-wrap gap-2">
            {selectedSeats.length > 0 ? (
              selectedSeats.map((seat) => (
                <span
                  key={seat}
                  className="bg-[#f84565] text-white px-3 py-1 rounded-full text-xs font-semibold"
                >
                  {seat}
                </span>
              ))
            ) : (
              <span className="text-gray-400">None</span>
            )}
          </div>
        </div>
        {/* Proceed Button */}
        <div className=" flex justify-center md:justify-end mt-10">
          <Link
            to={"/my-bookings"}
            className="flex items-center gap-2 bg-[#f84565] hover:bg-[#f84565]/90 text-white font-bold px-8 py-3 rounded-full shadow-lg transition-all duration-200 text-lg"
          >
            Proceed to checkout
            <ArrowRight strokeWidth={3} className="w-5 h-5" />
          </Link>
        </div>
      </main>
    </div>
  ) : (
    <Loading />
  );
};

export default SeatLayout;