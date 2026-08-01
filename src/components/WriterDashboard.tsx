import React, { useState } from "react";
import { Book, BlogPost, PoetryPiece } from "../types";
import { 
  PenTool, 
  Plus, 
  Camera,
  BookOpen,
  Compass,
  Feather
} from "lucide-react";

interface WriterDashboardProps {
  books: Book[];
  blogs: BlogPost[];
  poetryList: PoetryPiece[];
  onAddBook: (book: Book) => void;
  onAddBlog: (blog: BlogPost) => void;
  onOpenPoetryEditor: () => void;
  userAvatar?: string;
  userName?: string;
  onEditPFP?: () => void;
}

export const WriterDashboard: React.FC<WriterDashboardProps> = ({
  books,
  blogs,
  poetryList,
  onAddBook,
  onAddBlog,
  onOpenPoetryEditor,
  userAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  userName = "Chirag Jangid",
  onEditPFP
}) => {
  const [activeTab, setActiveTab] = useState<"books" | "blogs" | "poetry" | "new_book" | "new_blog">("books");

  // New Book State Form
  const [bookTitle, setBookTitle] = useState("");
  const [bookSubtitle, setBookSubtitle] = useState("");
  const [bookCategory, setBookCategory] = useState<any>("Poetry");
  const [bookDesc, setBookDesc] = useState("");
  const [bookCover, setBookCover] = useState("https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800");
  const [chapter1Title, setChapter1Title] = useState("Chapter 1: Pehla Kadam");
  const [chapter1Text, setChapter1Text] = useState("");

  // New Blog State Form
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSubtitle, setBlogSubtitle] = useState("");
  const [blogCategory, setBlogCategory] = useState<any>("Poetry");
  const [blogContent, setBlogContent] = useState("");
  const [blogCover, setBlogCover] = useState("https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800");

  const handleCreateBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !chapter1Text.trim()) {
      alert("Please fill in book title and chapter text.");
      return;
    }

    const newBook: Book = {
      id: `book-${Date.now()}`,
      title: bookTitle.trim(),
      subtitle: bookSubtitle.trim(),
      author: userName,
      authorId: "chirag-01",
      coverImage: bookCover,
      category: bookCategory,
      description: bookDesc || "Published on NazmVerse platform.",
      publishedDate: new Date().toISOString().split("T")[0],
      rating: 5.0,
      reviewsCount: 1,
      language: "Hindi",
      readingTimeMinutes: 15,
      tags: [bookCategory, "NazmVerse"],
      pages: [
        {
          pageNumber: 1,
          chapterTitle: chapter1Title,
          text: chapter1Text
        }
      ]
    };

    onAddBook(newBook);
    alert("Book successfully published to NazmVerse 3D Library!");
    setActiveTab("books");
    setBookTitle("");
    setChapter1Text("");
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogContent.trim()) {
      alert("Please fill in blog title and content.");
      return;
    }

    const newBlog: BlogPost = {
      id: `blog-${Date.now()}`,
      title: blogTitle.trim(),
      subtitle: blogSubtitle.trim(),
      content: blogContent.trim(),
      author: userName,
      authorAvatar: userAvatar,
      publishedDate: new Date().toISOString().split("T")[0],
      category: blogCategory,
      coverImage: blogCover,
      readTime: "4 min read",
      likes: 1,
      commentsCount: 0,
      tags: [blogCategory, "Blog"]
    };

    onAddBlog(newBlog);
    alert("Blog successfully published to NazmVerse!");
    setActiveTab("blogs");
    setBlogTitle("");
    setBlogContent("");
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-amber-500/20">
        <div className="flex items-center gap-4">
          
          {/* Author PFP Badge */}
          <div className="relative group cursor-pointer" onClick={onEditPFP}>
            <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-[#D4AF37] to-amber-500 shadow-lg">
              <img src={userAvatar} alt={userName} className="w-full h-full object-cover rounded-full bg-black" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-black border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-md group-hover:scale-110 transition-transform">
              <Camera className="w-3 h-3" />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-mono mb-1">
              <PenTool className="w-3 h-3 text-amber-400" />
              <span>Author Studio • {userName}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
              WRITER DASHBOARD
            </h2>
            <p className="text-zinc-400 text-xs mt-0.5">
              Manage your published books, blogs, nazms, chapters, drafts, and media attachments.
            </p>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {onEditPFP && (
            <button
              onClick={onEditPFP}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 border border-[#D4AF37]/50 text-[#D4AF37] font-mono text-xs hover:bg-[#D4AF37] hover:text-black transition-all cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Change PFP</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab("new_book")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New 3D Book</span>
          </button>

          <button
            onClick={() => setActiveTab("new_blog")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-800 border border-amber-500/30 text-amber-300 font-semibold text-xs hover:bg-zinc-700 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Blog</span>
          </button>

          <button
            onClick={onOpenPoetryEditor}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-950/60 border border-red-500/40 text-red-200 font-semibold text-xs hover:bg-red-900 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Compose Nazm</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Published 3D Books</div>
          <div className="text-2xl font-serif font-bold text-amber-300">{books.length}</div>
        </div>
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Published Blogs</div>
          <div className="text-2xl font-serif font-bold text-amber-300">{blogs.length}</div>
        </div>
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-1">
          <div className="text-xs font-mono text-zinc-400">Published Poetry / Nazms</div>
          <div className="text-2xl font-serif font-bold text-amber-300">{poetryList.length}</div>
        </div>
        <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 to-black border border-amber-500/30 space-y-1">
          <div className="text-xs font-mono text-amber-400">Total Reader Engagement</div>
          <div className="text-2xl font-serif font-bold text-amber-200">12,450+ Reads</div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 mb-8 border-b border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab("books")}
          className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
            activeTab === "books" ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white"
          }`}
        >
          My 3D Books ({books.length})
        </button>

        <button
          onClick={() => setActiveTab("blogs")}
          className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
            activeTab === "blogs" ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white"
          }`}
        >
          My Blogs ({blogs.length})
        </button>

        <button
          onClick={() => setActiveTab("poetry")}
          className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
            activeTab === "poetry" ? "bg-amber-500 text-black font-bold" : "text-zinc-400 hover:text-white"
          }`}
        >
          My Nazms ({poetryList.length})
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === "books" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((b) => (
            <div key={b.id} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
              <div className="flex gap-4">
                <img src={b.coverImage} alt={b.title} className="w-16 h-20 object-cover rounded-lg border border-zinc-700" />
                <div>
                  <h4 className="font-serif font-bold text-amber-200 text-base">{b.title}</h4>
                  <p className="text-xs text-zinc-400">{b.category} • {b.pages.length} Pages</p>
                  <p className="text-[10px] font-mono text-amber-400 mt-1">Published: {b.publishedDate}</p>
                </div>
              </div>
              <p className="text-xs text-zinc-400 line-clamp-2">{b.description}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "blogs" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((bg) => (
            <div key={bg.id} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
              <h4 className="font-serif font-bold text-amber-200 text-base">{bg.title}</h4>
              <p className="text-xs text-zinc-400">{bg.category} • {bg.readTime}</p>
              <p className="text-xs text-zinc-300 line-clamp-3">{bg.content}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "poetry" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {poetryList.map((pt) => (
            <div key={pt.id} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
              <h4 className="font-serif font-bold text-amber-200 text-base">{pt.title}</h4>
              <p className="text-xs font-mono text-amber-400">{pt.category} ({pt.language})</p>
              <div className="text-xs font-serif italic text-zinc-300 line-clamp-3 whitespace-pre-line">
                {pt.body.join("\n")}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Book Form */}
      {activeTab === "new_book" && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-zinc-900 border border-amber-500/30 space-y-6">
          <h3 className="text-2xl font-serif font-bold text-amber-200">Publish New 3D Book</h3>
          <form onSubmit={handleCreateBook} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Book Title</label>
              <input
                type="text"
                required
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="e.g. Nazm-e-Chirag"
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Subtitle</label>
              <input
                type="text"
                value={bookSubtitle}
                onChange={(e) => setBookSubtitle(e.target.value)}
                placeholder="e.g. A Collection of Heartfelt Verses"
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-amber-400 mb-1">Category</label>
                <select
                  value={bookCategory}
                  onChange={(e: any) => setBookCategory(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
                >
                  <option value="Poetry">Poetry</option>
                  <option value="Nazm">Nazm</option>
                  <option value="Shayari">Shayari</option>
                  <option value="Stories">Stories</option>
                  <option value="Novels">Novels</option>
                  <option value="Technology">Technology</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-amber-400 mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={bookCover}
                  onChange={(e) => setBookCover(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Book Description</label>
              <textarea
                rows={3}
                value={bookDesc}
                onChange={(e) => setBookDesc(e.target.value)}
                placeholder="Summary of your book..."
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Chapter 1 Title</label>
              <input
                type="text"
                value={chapter1Title}
                onChange={(e) => setChapter1Title(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Chapter 1 Content</label>
              <textarea
                required
                rows={6}
                value={chapter1Text}
                onChange={(e) => setChapter1Text(e.target.value)}
                placeholder="Write or paste your first chapter..."
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 font-serif leading-relaxed focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("books")}
                className="px-5 py-2.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400"
              >
                Publish Book
              </button>
            </div>
          </form>
        </div>
      )}

      {/* New Blog Form */}
      {activeTab === "new_blog" && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-zinc-900 border border-amber-500/30 space-y-6">
          <h3 className="text-2xl font-serif font-bold text-amber-200">Publish New Blog Article</h3>
          <form onSubmit={handleCreateBlog} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Blog Title</label>
              <input
                type="text"
                required
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
                placeholder="Article title..."
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Subtitle</label>
              <input
                type="text"
                value={blogSubtitle}
                onChange={(e) => setBlogSubtitle(e.target.value)}
                placeholder="Short tagline..."
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Article Content</label>
              <textarea
                required
                rows={8}
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                placeholder="Write your article in Markdown or rich text..."
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 font-serif leading-relaxed focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab("blogs")}
                className="px-5 py-2.5 rounded-full bg-zinc-800 text-zinc-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400"
              >
                Publish Blog
              </button>
            </div>
          </form>
        </div>
      )}

    </section>
  );
};
