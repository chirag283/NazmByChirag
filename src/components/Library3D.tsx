import React, { useState } from "react";
import { Book, Category } from "../types";
import { BookOpen, Star, Clock, Tag, Search, Filter, Sparkles, Eye, PlusCircle } from "lucide-react";

interface Library3DProps {
  books: Book[];
  onOpenBook: (bookId: string) => void;
  onOpenAddBook: () => void;
}

const CATEGORIES: Category[] = [
  "Poetry",
  "Nazm",
  "Shayari",
  "Quotes",
  "Stories",
  "Novels",
  "Blogs",
  "Articles",
  "Technology",
  "Motivation",
  "Love",
  "Life",
  "Philosophy",
  "Personal Journal",
  "Art"
];

export const Library3D: React.FC<Library3DProps> = ({ books, onOpenBook, onOpenAddBook }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = books.filter((book) => {
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    const matchesSearch = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-amber-500/20">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Virtual Shelf & Archives</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
            3D DIGITAL LIBRARY
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Browse through luxury 3D hardcover books, Nazm anthologies, stories, and philosophical treatises.
          </p>
        </div>

        <button
          onClick={onOpenAddBook}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all self-start md:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-black" />
          <span>Publish New Book</span>
        </button>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-4 mb-10">
        
        {/* Search Bar */}
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search books by title, author (Chirag Jangid), tags or topics..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-zinc-900/90 border border-zinc-800 text-amber-100 text-xs focus:outline-none focus:border-amber-500/60 placeholder-zinc-500 transition-all shadow-inner"
          />
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
              selectedCategory === "All"
                ? "bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-amber-200"
            }`}
          >
            All Categories ({books.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = books.filter(b => b.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20"
                    : "bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:text-amber-200"
                }`}
              >
                {cat} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>

      </div>

      {/* Books 3D Grid */}
      {filteredBooks.length === 0 ? (
        <div className="text-center py-20 rounded-2xl bg-zinc-900/40 border border-zinc-800">
          <BookOpen className="w-12 h-12 mx-auto text-zinc-600 mb-3" />
          <h3 className="text-lg font-serif text-amber-200">No books found in this category</h3>
          <p className="text-xs text-zinc-400 mt-1">Try resetting your search query or publish a new book!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="group relative rounded-2xl bg-zinc-900/80 border border-amber-500/20 hover:border-amber-500/60 p-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col justify-between"
            >
              
              {/* 3D Cover Styling */}
              <div className="relative rounded-xl overflow-hidden aspect-[3/4] mb-4 bg-zinc-950 border border-zinc-800 group-hover:scale-[1.02] transition-transform duration-500">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Book Spine Shadow Overlay */}
                <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/80 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-500/30 text-[10px] font-mono text-amber-300 uppercase tracking-widest">
                  {book.category}
                </div>

                {/* Read Button Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <button
                    onClick={() => onOpenBook(book.id)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Open 3D Reader</span>
                  </button>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-amber-400">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{book.rating} ({book.reviewsCount})</span>
                  </div>
                  <div className="flex items-center gap-1 text-zinc-400">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{book.readingTimeMinutes}m read</span>
                  </div>
                </div>

                <h3 className="text-xl font-serif font-bold text-amber-100 group-hover:text-amber-300 transition-colors line-clamp-1">
                  {book.title}
                </h3>
                
                {book.subtitle && (
                  <p className="text-xs font-serif italic text-amber-200/70 line-clamp-1">
                    {book.subtitle}
                  </p>
                )}

                <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                  {book.description}
                </p>

                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-zinc-800">
                  <span>Author: <strong className="text-zinc-300">{book.author}</strong></span>
                  <span>{book.pages.length} Pages</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
};
