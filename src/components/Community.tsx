import React, { useState } from "react";
import { Users, MessageSquare, Heart, Share2, Send, Sparkles, UserCheck } from "lucide-react";

export const Community: React.FC = () => {
  const [posts, setPosts] = useState([
    {
      id: "c1",
      author: "Priya Sharma",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      time: "2 hours ago",
      text: "Just finished reading Chirag Jangid's 'Nazm-e-Chirag'. The line 'Kagaz pe bikhri hai syahi...' brought tears to my eyes. Truly an emotional masterpiece!",
      likes: 42,
      isLiked: false
    },
    {
      id: "c2",
      author: "Aaman Verma",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      time: "5 hours ago",
      text: "The 3D page flip animation and ambient piano music in NazmVerse feels like sitting inside an old library in Jaipur. Exceptional design!",
      likes: 89,
      isLiked: false
    }
  ]);

  const [newPostText, setNewPostText] = useState("");
  const [followingAuthor, setFollowingAuthor] = useState(false);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostText.trim()) {
      setPosts([
        {
          id: `c-${Date.now()}`,
          author: "Chirag Jangid",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
          time: "Just now",
          text: newPostText.trim(),
          likes: 1,
          isLiked: true
        },
        ...posts
      ]);
      setNewPostText("");
    }
  };

  const toggleLike = (id: string) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, likes: p.likes + (p.isLiked ? -1 : 1), isLiked: !p.isLiked } : p
      )
    );
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-white space-y-8">
      
      {/* Header */}
      <div className="pb-6 border-b border-amber-500/20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
          <Users className="w-3.5 h-3.5 text-amber-400" />
          <span>Poets & Readers Community</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
          NAZMVERSE COMMUNITY
        </h2>
        <p className="text-zinc-400 text-sm mt-1">
          Connect with literature lovers, share poetic thoughts, and follow authors.
        </p>
      </div>

      {/* Author Follow Card */}
      <div className="p-6 rounded-3xl bg-zinc-900 border border-amber-500/30 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
            alt="Chirag Jangid"
            className="w-14 h-14 rounded-full object-cover border-2 border-amber-500"
          />
          <div>
            <h3 className="font-serif font-bold text-amber-200 text-base">Chirag Jangid (Founder)</h3>
            <p className="text-xs text-zinc-400 font-mono">Poet & Full Stack Architect • 2.4k Followers</p>
          </div>
        </div>

        <button
          onClick={() => setFollowingAuthor(!followingAuthor)}
          className={`px-5 py-2.5 rounded-full font-bold text-xs transition-all flex items-center gap-1.5 ${
            followingAuthor
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              : "bg-amber-500 text-black hover:bg-amber-400"
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>{followingAuthor ? "Following" : "Follow Author"}</span>
        </button>
      </div>

      {/* Post Box */}
      <form onSubmit={handleCreatePost} className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-3">
        <textarea
          rows={3}
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="Share your literary thoughts, quote reflections, or feedback..."
          className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Post Reflection</span>
          </button>
        </div>
      </form>

      {/* Feed Posts */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800 space-y-3">
            <div className="flex items-center gap-3">
              <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-serif font-bold text-amber-200 text-sm">{post.author}</h4>
                <p className="text-[10px] font-mono text-zinc-500">{post.time}</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-200 font-serif leading-relaxed">{post.text}</p>

            <div className="pt-2 border-t border-zinc-800/80 flex items-center gap-4">
              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-1 text-xs ${post.isLiked ? "text-red-400" : "text-zinc-400 hover:text-red-400"}`}
              >
                <Heart className={`w-3.5 h-3.5 ${post.isLiked ? "fill-red-500 text-red-500" : ""}`} />
                <span>{post.likes}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
