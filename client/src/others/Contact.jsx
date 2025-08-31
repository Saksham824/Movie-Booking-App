import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Clock } from "lucide-react";
import BlurCircle from "../components/BlurCircle";
import { Link } from "react-router-dom";

export default function Contact() {
  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="relative mt-10 px-2 sm:px-6 py-16  min-h-screen">
      {/* Decorative Blur Circles */}
      <BlurCircle className="absolute top-0 left-0 z-0" />
      <BlurCircle className="absolute top-0 right-0 z-0" right="0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-4 tracking-tight">
          <span className="text-white">Contact</span> <span className="text-red-600">Us</span>
        </h2>
        <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-10">
          We’re here to help you with bookings, movie info, and more!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Section - Contact Info & Extras */}
          <div className="flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="bg-white/80 dark:bg-gray-800/80 rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="text-red-600" /> <span className="text-white">Our Location</span>
                </h3>
                <p className="mb-2 text-gray-200">123 Cinema Street, Mumbai, India</p>
                <div className="flex text-gray-300 items-center gap-3 mb-2">
                  <Mail className="text-red-600" />
                  <Link to="mailto:sakshams824@gmail.com" className="hover:underline">
                    sakshams824@gmail.com
                  </Link>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-red-600" />
                  <Link to="tel:+916005310237" className="hover:underline text-gray-300">
                    +91 600-531-0237
                  </Link>
                </div>
              </div>

              <div className="bg-white/80 dark:bg-gray-800/80 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Clock className="text-red-600" /> <span className="text-white">Working Hours</span>
                </h3>
                <ul className="text-gray-700 dark:text-gray-300 text-sm">
                  <li>Mon - Fri: 9:00 AM - 10:00 PM</li>
                  <li>Sat - Sun: 10:00 AM - 12:00 AM</li>
                  <li>Public Holidays: 10:00 AM - 8:00 PM</li>
                </ul>
              </div>

              <div className="flex gap-4 mt-4">
                <Link to="#" aria-label="Facebook" className="text-gray-500 hover:text-blue-600 transition">
                  <Facebook size={28} />
                </Link>
                <Link to="#" aria-label="Twitter" className="text-gray-500 hover:text-sky-500 transition">
                  <Twitter size={28} />
                </Link>
                <Link to="#" aria-label="Instagram" className="text-gray-500 hover:text-pink-500 transition">
                  <Instagram size={28} />
                </Link>
              </div>
            </div>

            {/* FAQ Teaser */}
            <div className="bg-gradient-to-r from-red-100 via-white to-red-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 rounded-xl p-4 mt-6 shadow">
                <BlurCircle/>
                <BlurCircle right="0"/>
              <h4 className="font-semibold text-white mb-1">Need quick answers?</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Check our <Link to="#" className="text-red-600 hover:underline">FAQ page</Link> for common questions about bookings, refunds, and more!
              </p>
            </div>
          </div>

          {/* Right Section - Contact Form */}
          <form
            className="bg-white/90 dark:bg-gray-900/90 shadow-2xl rounded-2xl p-8 space-y-6 border border-gray-100 dark:border-gray-800"
            aria-label="Contact form"
          >
            <div>
              <label htmlFor="name" className="block text-sm text-white font-medium mb-1">
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your Name"
                className="w-full p-3 placeholder:text-gray-500 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-red-500 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-white font-medium mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Your Email"
                className="w-full p-3 placeholder:text-gray-500 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-red-500 outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm  text-white font-medium mb-1">
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                placeholder="Your Message"
                className="w-full p-3 placeholder:text-gray-500 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-red-500 outline-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow-lg transition"
            >
              Send Message
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
              We usually respond within 24 hours.
            </p>
          </form>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl text-white font-bold mb-2">Ready to book your next movie?</h3>
          <Link
          onClick={scroll}
            to="/movies"
            className="inline-block px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </section>
  );
}