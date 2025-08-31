import React from 'react'
import logo from '../assets/logo.svg'
import play from '../assets/googleplay.svg'
import app from '../assets/appStore.svg'
import { Facebook, Twitter, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {

  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  
  return (
    <footer className="relative bg-gradient-to-br from-neutral-900 via-black to-neutral-950 text-gray-300 pt-14 pb-8 px-4 sm:px-8 md:px-16 overflow-hidden">
      {/* Glassmorphism effect */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-white/5 backdrop-blur-[3px]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {/* Left Section - Logo + About */}
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="QuickShow Logo" className="h-10 w-auto drop-shadow-lg" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-400 max-w-md">
            QuickShow brings you the latest movies, series, and entertainment at your fingertips. Discover, book, and enjoy your favorite shows anytime, anywhere.
          </p>

          {/* Store Badges */}
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <Link to="#" className="transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
              <img src={play} alt="Google Play" className="h-10 w-auto drop-shadow" />
            </Link>
            <Link to="#" className="transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
              <img src={app} alt="App Store" className="h-10 w-auto drop-shadow" />
            </Link>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div>
          <h3 className="text-lg font-bold text-white mb-5 tracking-wide uppercase">Company</h3>
          <ul onClick={scroll} className="space-y-3">
            <li>
              <Link to="/about" className="hover:text-pink-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-pink-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
                Contact us
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-pink-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/community" className="hover:text-pink-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
                Community
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-pink-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section - Contact & Social */}
        <div>
          <h3 className="text-lg font-bold text-white mb-5 tracking-wide uppercase">Get in touch</h3>
          <ul className="space-y-3 text-base">
            <li>
              <span className="font-semibold text-gray-400">Phone:</span>
              <Link to="tel:+916005310237" className="ml-2 hover:text-pink-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">+91 600-531-0237</Link>
            </li>
            <li>
              <span className="font-semibold text-gray-400">Email:</span>
              <Link to="mailto:sakshams824@gmail.com" className="ml-2 hover:text-pink-400 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 rounded">sakshams824@gmail.com</Link>
            </li>
          </ul>
          {/* Social icons */}
          <div className="flex gap-4 mt-6">
            <Link to="#" aria-label="Facebook" className="p-2 rounded-full bg-white/5 hover:bg-pink-500/20 hover:text-pink-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link to="#" aria-label="Twitter" className="p-2 rounded-full bg-white/5 hover:bg-pink-500/20 hover:text-pink-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link to="#" aria-label="Instagram" className="p-2 rounded-full bg-white/5 hover:bg-pink-500/20 hover:text-pink-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 mt-12 border-t border-gray-800 pt-6 text-center text-xs sm:text-sm text-gray-500">
         {new Date().getFullYear()} © <span className="font-semibold text-white">QuickShow</span>. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer