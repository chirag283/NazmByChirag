import React, { useState } from "react";
import { BlogPost } from "../types";
import { Heart, MessageSquare, Share2, Compass, Clock, User, Bookmark, Send, Sparkles, Search } from "lucide-react";

interface BlogPlatformProps {
  blogs: BlogPost[];
}

export const BlogPlatform: React.FC<BlogPlatformProps> = ({ blogs }) => {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [likedPosts, setLikedPosts] = useState<{ [id: string]: boolean }>({});
  const [comments, setComments] = useState<{ [id: string]: string[] }>({});
  const [newComment, setNewComment] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const categories = ["All", "Poetry", "Technology", "AI", "Programming", "Lifestyle", "Motivation", "Personal Journal", "Art", "Travel"];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCat = selectedCategory === "All" || blog.category === selectedCategory;
    const matchesQuery = 
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts({ ...likedPosts, [id]: !likedPosts[id] });
  };

  const handleAddComment = (blogId: string) => {
    if (newComment.trim()) {
      setComments({
        ...comments,
        [blogId]: [...(comments[blogId] || []), newComment.trim()]
      });
      setNewComment("");
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Blog Article Full Reader View */}
      {selectedBlog ? (
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
          
          <button
            onClick={() => setSelectedBlog(null)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs hover:bg-zinc-800 transition-all cursor-pointer"
          >
            ← Back to All Articles
          </button>

          {/* Header */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs">
              {selectedBlog.category}
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-amber-100 leading-tight">
              {selectedBlog.title}
            </h1>
            {selectedBlog.subtitle && (
              <p className="text-lg font-serif italic text-amber-200/80">
                {selectedBlog.subtitle}
              </p>
            )}

            {/* Author Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-b border-zinc-800 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={selectedBlog.authorAvatar}
                  alt={selectedBlog.author}
                  className="w-11 h-11 rounded-full object-cover border border-amber-500/40"
                />
                <div>
                  <h4 className="font-serif font-bold text-amber-200 text-sm">{selectedBlog.author}</h4>
                  <p className="text-xs text-zinc-400 font-mono">{selectedBlog.authorBio || "Author on NazmVerse"}</p>
                </div>
              </div>
              <div className="text-right text-xs font-mono text-zinc-400">
                <div>{selectedBlog.publishedDate}</div>
                <div className="text-amber-400">{selectedBlog.readTime}</div>
              </div>
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-2xl overflow-hidden aspect-[16/9] border border-amber-500/20 shadow-2xl">
            <img src={selectedBlog.coverImage} alt={selectedBlog.title} className="w-full h-full object-cover" />
          </div>

          {/* Content Body */}
          <div className="prose prose-invert max-w-none text-zinc-200 text-base sm:text-lg leading-relaxed whitespace-pre-line font-serif space-y-4">
            {selectedBlog.content}
          </div>

          {/* Interaction Bar */}
          <div className="flex items-center justify-between py-6 border-t border-b border-zinc-800">
            <div className="flex items-center gap-4">
              <button
                onClick={(e) => handleLike(selectedBlog.id, e)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-all ${
                  likedPosts[selectedBlog.id]
                    ? "bg-red-500/20 text-red-400 border-red-500/40"
                    : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:text-red-400"
                }`}
              >
                <Heart className={`w-4 h-4 ${likedPosts[selectedBlog.id] ? "fill-red-500" : ""}`} />
                <span>{selectedBlog.likes + (likedPosts[selectedBlog.id] ? 1 : 0)} Likes</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <MessageSquare className="w-4 h-4 text-amber-400" />
                <span>{(comments[selectedBlog.id] || []).length + selectedBlog.commentsCount} Comments</span>
              </div>
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("Article link copied to clipboard!");
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-amber-300 hover:bg-zinc-800"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xl font-serif font-bold text-amber-200">Reader Discussions & Thoughts</h3>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your reflection or comment..."
                className="flex-1 p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50"
              />
              <button
                onClick={() => handleAddComment(selectedBlog.id)}
                className="px-5 py-3 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post</span>
              </button>
            </div>

            <div className="space-y-3">
              {(comments[selectedBlog.id] || []).map((c, i) => (
                <div key={i} className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs space-y-1">
                  <div className="font-serif font-bold text-amber-300">Reader</div>
                  <p className="text-zinc-300">{c}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        /* Blog Main Grid */
        <div className="space-y-10">
          
          {/* Section Header */}
          <div className="pb-6 border-b border-amber-500/20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Medium-Style Editorial Platform</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
              NAZMVERSE BLOGS
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Thoughtful essays, technical insights, poetry guides, and personal reflections by Chirag Jangid and guest authors.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto w-full no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20"
                      : "bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-amber-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amber-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500"
              />
            </div>
          </div>

          {/* Articles Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                onClick={() => setSelectedBlog(blog)}
                className="group rounded-2xl bg-zinc-900/70 border border-amber-500/20 hover:border-amber-500/60 overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/30 text-[10px] font-mono text-amber-300">
                      {blog.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-400">
                      <span>{blog.publishedDate}</span>
                      <span>•</span>
                      <span className="text-amber-400">{blog.readTime}</span>
                    </div>

                    <h3 className="text-xl font-serif font-bold text-amber-100 group-hover:text-amber-300 transition-colors line-clamp-2">
                      {blog.title}
                    </h3>

                    {blog.subtitle && (
                      <p className="text-xs font-serif italic text-amber-200/70 line-clamp-2">
                        {blog.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-zinc-800/80 text-xs font-mono text-zinc-400">
                  <div className="flex items-center gap-2">
                    <img src={blog.authorAvatar} alt={blog.author} className="w-6 h-6 rounded-full object-cover" />
                    <span>{blog.author}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-red-400" /> {blog.likes}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter Box */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-amber-950/60 via-zinc-900 to-black border border-amber-500/30 text-center space-y-4 shadow-2xl">
            <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
            <h3 className="text-2xl font-serif font-bold text-amber-200">
              Subscribe to NazmVerse Literary Dispatch
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
              Get weekly poetry collections, technical essays on React & AI, and early access to new digital books directly in your inbox.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono inline-block">
                ✨ Thank you for subscribing! Welcome to the NazmVerse family.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-4 py-3 rounded-full bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-all cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>
      )}

    </section>
  );
};
