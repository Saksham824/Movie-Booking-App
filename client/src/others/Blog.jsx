import { useState } from "react";
import { Calendar, User, ArrowRight, Tag, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";
import BlurCircle from "../components/BlurCircle";
import { dummyBlogs } from "../assets/assets";

export default function BlogPage() {
  const [blogs] = useState(dummyBlogs);
  const [search, setSearch] = useState("");

  // Filter blogs by title or author
  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen text-white px-4 md:px-10 py-12">
      <div className="max-w-7xl z-50 mx-auto">
        {/* Header */}
        <div className="flex mt-14 flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <BlurCircle />
          <BlurCircle right="0" />
          <h1 className="text-3xl text-center md:text-4xl font-extrabold tracking-tight">
            Latest Blogs
          </h1>
          {/* Search Bar */}
          <div className="flex z-50 items-center bg-white/10 rounded-xl px-4 py-2 shadow border border-white/10 w-full md:w-80">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or author..."
              className="bg-transparent outline-none text-white flex-1 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.length === 0 && (
            <div className="col-span-full text-center text-gray-400 py-12">
              No blogs found.
            </div>
          )}
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="relative group bg-white/5 rounded-2xl overflow-hidden shadow-xl border border-white/10 hover:scale-[1.025] transition-transform duration-200"
            >
              {/* Featured Badge */}
              {blog.featured && (
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1 bg-red-600/90 text-xs px-3 py-1 rounded-full font-semibold shadow">
                  <Star size={14} className="text-yellow-300" />
                  Featured
                </div>
              )}

              {/* Image */}
              <div className="relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-52 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                {/* Categories */}
                <div className="flex gap-2 mb-2 flex-wrap">
                  {blog.categories.map((cat) => (
                    <span
                      key={cat}
                      className="flex items-center gap-1 bg-red-500/20 text-red-200 text-xs px-2 py-0.5 rounded-full"
                    >
                      <Tag size={12} /> {cat}
                    </span>
                  ))}
                </div>

                <h2 className="text-xl font-bold mb-2 line-clamp-2">{blog.title}</h2>

                {/* Meta info */}
                <div className="flex items-center text-xs text-gray-400 gap-4 mb-3 flex-wrap">
                  <span className="flex items-center gap-1">
                    <User size={14} /> {blog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {blog.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {blog.readingTime} min read
                  </span>
                </div>

                <p className="text-gray-300 mb-4 line-clamp-3">{blog.excerpt}</p>

                {/* Read More */}
                <div className="mt-auto">
                  <Link
                    to={`/blog/${blog.id}`}
                    className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 font-semibold transition"
                  >
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <BlurCircle />
        <BlurCircle right="0" />

        {/* Newsletter */}
        <div className="mt-16 z-50 max-w-2xl mx-auto bg-white/10 border border-white/10 
        rounded-2xl p-8 shadow-lg text-center">
          <h3 className="text-2xl font-bold mb-2">📬 Subscribe to our Newsletter</h3>
          <p className="text-gray-300 mb-4">
            Get the latest blog updates and movie news delivered to your inbox!
          </p>
          <form
            className="flex z-50 flex-col sm:flex-row gap-3 justify-center"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Subscribed!");
            }}
          >
            <input
              type="email"
              required
              placeholder="Your email address"
              className="flex-1 z-50 px-4 py-2 rounded-lg bg-zinc-800 text-white outline-none border border-white/10 focus:border-red-500"
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-500 px-6 py-2 rounded-lg font-semibold transition shadow active:scale-95"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
