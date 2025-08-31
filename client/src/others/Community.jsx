import { useState } from "react";
import {
  MessageCircle,
  ThumbsUp,
  Send,
  UserCircle2,
  TrendingUp,
  X,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import BlurCircle from "../components/BlurCircle";

const trendingTopics = [
  "Avengers",
  "Soundtracks",
  "Movie Reviews",
  "Marvel",
  "Cinematography",
];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export default function Community() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: "John Doe",
      date: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      content: "Just watched the new Avengers trailer 🔥 Who else is hyped?",
      likes: 12,
      comments: [
        { user: "Sarah Lee", text: "Can't wait! 😍" },
        { user: "Mike", text: "Looks epic!" },
      ],
    },
    {
      id: 2,
      user: "Sarah Lee",
      date: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      content: "Best movie soundtrack recommendations? 🎶",
      likes: 8,
      comments: [
        { user: "John Doe", text: "Interstellar OST is a masterpiece." },
      ],
    },
  ]);

  const [newPost, setNewPost] = useState("");
  const [showComments, setShowComments] = useState(null);
  const [commentInput, setCommentInput] = useState("");

  // Like handler
  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  // Post handler
  const handlePost = () => {
    if (!newPost.trim()) return;
    const newEntry = {
      id: posts.length + 1,
      user: "Guest User",
      date: new Date(),
      content: newPost,
      likes: 0,
      comments: [],
    };
    setPosts([newEntry, ...posts]);
    setNewPost("");
  };

  // Comment handler
  const handleComment = (postId) => {
    if (!commentInput.trim()) return;
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                { user: "Guest User", text: commentInput },
              ],
            }
          : post
      )
    );
    setCommentInput("");
  };

  return (
    <div className="min-h-screen  text-white px-2 md:px-8 py-10">
            <BlurCircle/>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex mt-14 flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <BlurCircle right="0"/>
          <h1 className="text-3xl text-center md:text-4xl font-extrabold tracking-tight">
             Community
          </h1>
          <div className="flex items-center gap-2 bg-red-700/20 px-4 py-2 rounded-xl shadow">
            <TrendingUp size={20} className="text-red-400" />
            <span className="font-semibold text-red-300">Trending:</span>
            <div className="flex gap-2 flex-wrap">
              {trendingTopics.map((topic) => (
                <span
                  key={topic}
                  className="bg-red-500/20 px-2 py-0.5 rounded text-xs text-red-200"
                >
                  #{topic}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Post Input */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 mb-8 shadow-lg border border-white/10">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full p-3 rounded-xl bg-black/30 text-white outline-none resize-none border border-white/10 focus:border-red-500 transition"
            rows={3}
          />
          <div className="flex justify-end">
            <button
              onClick={handlePost}
              className="mt-3 flex items-center gap-2 bg-red-600 hover:bg-red-500 px-5 py-2 rounded-xl transition font-semibold shadow active:scale-95"
            >
              <Send size={18} /> Post
            </button>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 shadow-lg border border-white/10"
            >
              <div className="flex items-center gap-3 mb-2">
                <BlurCircle/>
                <BlurCircle right="0"/>
                <div className="w-10 h-10 z-50 rounded-full bg-red-700 flex items-center justify-center text-xl font-bold shadow">
                  <UserCircle2 className="hidden md:block text-red-300" size={36} />
                  <span className="md:hidden">{getInitials(post.user)}</span>
                </div>
                <div>
                  <h2 className="font-semibold text-lg">{post.user}</h2>
                  <p className="text-xs text-gray-400">
                    {formatDistanceToNow(new Date(post.date), { addSuffix: true })}
                  </p>
                </div>
              </div>
              <p className="text-gray-200 mb-4 text-base">{post.content}</p>
              <div className="flex items-center gap-6 text-gray-400">
                <button
                  className="flex items-center gap-1 hover:text-red-400 transition font-medium"
                  onClick={() => handleLike(post.id)}
                >
                  <ThumbsUp size={18} /> {post.likes}
                </button>
                <button
                  className="flex z-50 items-center gap-1 hover:text-red-400 transition font-medium"
                  onClick={() => setShowComments(post.id)}
                >
                  <MessageCircle size={18} /> {post.comments.length}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comments Modal */}
      {showComments && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-zinc-900 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-white/10 relative">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-red-400 transition"
              onClick={() => setShowComments(null)}
            >
              <X size={22} />
            </button>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <MessageCircle size={22} /> Comments
            </h3>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
              {posts
                .find((p) => p.id === showComments)
                ?.comments.map((c, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center text-sm font-bold">
                      {getInitials(c.user)}
                    </div>
                    <div>
                      <span className="font-semibold">{c.user}</span>
                      <p className="text-gray-300">{c.text}</p>
                    </div>
                  </div>
                ))}
              {posts.find((p) => p.id === showComments)?.comments.length === 0 && (
                <p className="text-gray-400 text-sm">No comments yet.</p>
              )}
            </div>
            <div className="flex gap-2">
              <input
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 rounded-lg bg-zinc-800 text-white outline-none border border-white/10 focus:border-red-500"
              />
              <button
                onClick={() => {
                  handleComment(showComments);
                }}
                className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-lg transition font-semibold shadow active:scale-95"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}