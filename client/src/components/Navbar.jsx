import { useState, useRef, useEffect } from "react";
import { Menu, X, Search, TicketPlus } from "lucide-react";
import logo from "../assets/logo.svg";
import { Link, useNavigate } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

export default function NavbarThree() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const navigate = useNavigate();

  // Close mega menu on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
    }
    if (isMegaMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMegaMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scroll = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Main Navbar */}
      <nav className="bg-black/20 w-full  fixed top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              onClick={scroll}
              to="/"
              className="flex-shrink-0 flex items-center gap-2 group"
            >
              <img
                src={logo}
                alt=""
                className="h-8 w-auto transition-transform group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center  justify-center">
              <div className="flex space-x-8 bg-neutral-900/70 px-8 py-3 rounded-full shadow-lg">
                <Link
                  to="/"
                  className="text-white hover:text-red-400 font-medium transition-colors duration-200"
                >
                  Home
                </Link>

                <Link
                  to="/movies"
                  className="text-white hover:text-red-400 font-medium transition-colors duration-200"
                >
                  Movies
                </Link>

                <Link
                  to="/trailers"
                  className="text-white hover:text-red-400 font-medium transition-colors duration-200"
                >
                  Trailers
                </Link>

                <Link
                  to="/favourites"
                  className="text-white hover:text-red-400 font-medium transition-colors duration-200"
                >
                  Favourites
                </Link>
              </div>
            </div>

            {/* Desktop Right Side */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Auth Buttons */}
              <div className="flex items-center space-x-3">
                {!user ? (
                  <button
                    onClick={openSignIn}
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
                  >
                    Login
                  </button>
                ) : (
                  <>
                    <UserButton>
                      <UserButton.MenuItems>
                        <UserButton.Action
                          onClick={() => navigate("/my-bookings")}
                          label="My Bookings"
                          labelIcon={<TicketPlus width={15} />}
                        />
                      </UserButton.MenuItems>
                    </UserButton>
                    <span className="text-white font-medium">
                      {user.username || user.firstName}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden z-50">
              <button
                onClick={toggleMenu}
                className="text-white z-50 hover:text-red-400 p-2 rounded-lg transition-colors duration-200"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setIsMenuOpen(false)}
            />
            <div className="fixed top-0 left-0 w-4/5 max-w-xs h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black border-r border-neutral-800 z-50 shadow-2xl animate-slide-in">
              <div className="flex z-50 items-center justify-between px-4 py-4 border-b border-neutral-800">
                <Link to="/" className="flex items-center gap-2">
                  <img src={logo} alt="" className="h-8 w-auto" />
                </Link>
                <button
                  onClick={toggleMenu}
                  className="text-white hover:text-red-400 p-2 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div onClick={scroll} className="px-4 pt-4 pb-6 z-50 space-y-2">

                {/* Mobile Navigation Links */}
                <Link
                  to="/"
                  className="block text-center text-white hover:text-red-400 hover:bg-neutral-800 px-3 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Home
                </Link>
                <Link
                  to="/movies"
                  className="block text-center text-white hover:text-red-400 hover:bg-neutral-800 px-3 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Movies
                </Link>
                <Link
                  to="/trailers"
                  className="block text-center text-white hover:text-red-400 hover:bg-neutral-800 px-3 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Trailers
                </Link>
                <Link
                  to="/community"
                  className="block text-center text-white hover:text-red-400 hover:bg-neutral-800 px-3 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Community
                </Link>
                <Link
                  to="/blog"
                  className="block text-center text-white hover:text-red-400 hover:bg-neutral-800 px-3 py-3 rounded-lg font-medium transition-colors duration-200"
                >
                  Blog
                </Link>

                {/* Mobile Auth Buttons */}
                <div className="border-t border-neutral-700 pt-4 mt-4 space-y-2">
                  {!user ? (
                    <button
                      onClick={openSignIn}
                      className="bg-gradient-to-r text-center flex items-center justify-center from-red-500 to-red-600 hover:from-red-600 hover:to-red-500 text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
                    >
                      Login
                    </button>
                  ) : (
                    <div className="flex gap-2 items-center justify-center">
                      <UserButton>
                        <UserButton.MenuItems>
                          <UserButton.Action
                            onClick={() => navigate("/my-bookings")}
                            label="My Bookings"
                            labelIcon={<TicketPlus width={15} />}
                          />
                        </UserButton.MenuItems>
                      </UserButton>
                      <span className="text-white font-medium">
                        {user.username || user.firstName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </nav>
    </div>
  );
}
