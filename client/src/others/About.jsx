import { Film, Users, Star, Heart, Ticket, CreditCard, CalendarDays } from "lucide-react";
import BlurCircle from "../components/BlurCircle";
import { Link } from "react-router-dom";

export default function AboutUs() {
  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="px-4 sm:px-8 md:px-16 py-16  text-white">
        <BlurCircle/>
        <BlurCircle right="0"/>
      <div className="max-w-7xl mx-auto mt-10 text-center">
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
          About <span className="text-red-400 drop-shadow-lg">MovieTime</span>
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
          Welcome to <span className="text-red-400 font-semibold">MovieTime</span> – your one-stop destination for booking the latest movies, discovering showtimes, and enjoying a seamless cinema experience. Whether you’re a casual viewer or a movie buff, we make your ticket booking fast, easy, and secure!
        </p>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-6 text-red-400">Why Choose MovieTime?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-800 p-7 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-red-500/20 rounded-full p-4">
                  <Film className="w-10 h-10 text-red-400" />
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Latest Movies</h4>
              <p className="text-gray-400 text-sm">
                Stay updated with the newest releases and trending blockbusters.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-800 p-7 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-red-500/20 rounded-full p-4">
                  <Users className="w-10 h-10 text-red-400" />
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">User Friendly</h4>
              <p className="text-gray-400 text-sm">
                A smooth and simple booking process for every movie lover.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-800 p-7 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-red-500/20 rounded-full p-4">
                  <Star className="w-10 h-10 text-red-400" />
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">Best Experience</h4>
              <p className="text-gray-400 text-sm">
                Enjoy top-class cinema experiences with easy ticket booking.
              </p>
            </div>
            {/* Card 4 */}
            <div className="bg-gradient-to-tr from-gray-800 via-gray-900 to-gray-800 p-7 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-center mb-4">
                <span className="bg-red-500/20 rounded-full p-4">
                  <Heart className="w-10 h-10 text-red-400" />
                </span>
              </div>
              <h4 className="text-lg font-semibold mb-2">For Movie Lovers</h4>
              <p className="text-gray-400 text-sm">
                Built with love for all the movie enthusiasts around the world.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16">
            <BlurCircle/>
            <BlurCircle right="0"/>
          <h3 className="text-2xl font-bold mb-8 text-red-400">How It Works</h3>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            {/* Step 1 */}
            <div className="flex flex-col items-center">
              <span className="bg-red-500/20 rounded-full p-4 mb-2">
                <CalendarDays className="w-8 h-8 text-red-400" />
              </span>
              <span className="font-semibold text-base mb-1">1. Choose Movie & Showtime</span>
              <span className="text-gray-400 text-xs text-center max-w-[140px]">
                Browse movies and select your preferred showtime.
              </span>
            </div>
            <span className="hidden md:block text-3xl text-gray-600">→</span>
            {/* Step 2 */}
            <div className="flex flex-col items-center">
              <span className="bg-red-500/20 rounded-full p-4 mb-2">
                <Ticket className="w-8 h-8 text-red-400" />
              </span>
              <span className="font-semibold text-base mb-1">2. Pick Your Seats</span>
              <span className="text-gray-400 text-xs text-center max-w-[140px]">
                Select your favorite seats with our interactive seat map.
              </span>
            </div>
            <span className="hidden md:block text-3xl text-gray-600">→</span>
            {/* Step 3 */}
            <div className="flex flex-col items-center">
              <span className="bg-red-500/20 rounded-full p-4 mb-2">
                <CreditCard className="w-8 h-8 text-red-400" />
              </span>
              <span className="font-semibold text-base mb-1">3. Secure Payment</span>
              <span className="text-gray-400 text-xs text-center max-w-[140px]">
                Pay securely with multiple payment options.
              </span>
            </div>
            <span className="hidden md:block text-3xl text-gray-600">→</span>
            {/* Step 4 */}
            <div className="flex flex-col items-center">
              <span className="bg-red-500/20 rounded-full p-4 mb-2">
                <Film className="w-8 h-8 text-red-400" />
              </span>
              <span className="font-semibold text-base mb-1">4. Enjoy the Show!</span>
              <span className="text-gray-400 text-xs text-center max-w-[140px]">
                Get your e-ticket and enjoy your movie!
              </span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <h4 className="text-xl font-bold mb-4">Ready for your next movie night?</h4>
          <Link
          onClick={scroll}
            to="/movies"
            className="inline-block bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-200"
          >
            Book Tickets Now
          </Link>
        </div>
      </div>
    </section>
  );
}