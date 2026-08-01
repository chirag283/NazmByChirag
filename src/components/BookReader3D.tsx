import React, { useState, useEffect } from "react";
import { Book, PageContent } from "../types";
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  List, 
  Search, 
  Bookmark, 
  Moon, 
  Sun, 
  Coffee, 
  Share2, 
  X, 
  Maximize2, 
  Minimize2,
  Sparkles,
  RotateCw
} from "lucide-react";

interface BookReader3DProps {
  book: Book;
  onClose: () => void;
}

type ReaderTheme = "night" | "sepia" | "light";

export const BookReader3D: React.FC<BookReader3DProps> = ({ book, onClose }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [theme, setTheme] = useState<ReaderTheme>("night");
  const [fontSize, setFontSize] = useState<number>(18);
  const [zoomLevel] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoFlip, setIsAutoFlip] = useState(false);
  const [showTOC, setShowTOC] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [quoteCardText, setQuoteCardText] = useState<string | null>(null);

  const totalPages = book.pages.length;
  const activePageObj: PageContent = book.pages[currentPage - 1] || {
    pageNumber: currentPage,
    text: "End of Book.",
  };

  // Auto Flip timer
  useEffect(() => {
    let timer: any;
    if (isAutoFlip && currentPage < totalPages) {
      timer = setTimeout(() => {
        handlePageChange(currentPage + 1);
      }, 5000);
    } else if (isAutoFlip && currentPage >= totalPages) {
      setIsAutoFlip(false);
    }
    return () => clearTimeout(timer);
  }, [isAutoFlip, currentPage, totalPages]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const toggleBookmark = (page: number) => {
    if (bookmarks.includes(page)) {
      setBookmarks(bookmarks.filter((b) => b !== page));
    } else {
      setBookmarks([...bookmarks, page]);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => console.log(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.log(err));
      setIsFullscreen(false);
    }
  };

  const getThemeStyles = () => {
    switch (theme) {
      case "light":
        return "bg-amber-50 text-zinc-900 border-amber-200 shadow-amber-900/10";
      case "sepia":
        return "bg-[#f5ebd7] text-[#433422] border-[#e2d0b5] shadow-amber-950/20";
      case "night":
      default:
        return "bg-zinc-950 text-amber-100/90 border-amber-500/20 shadow-black/80";
    }
  };

  // Generate Quote Card
  const handleGenerateQuoteCard = () => {
    const selected = window.getSelection()?.toString();
    const textToShare = selected && selected.trim().length > 0 ? selected : activePageObj.text.slice(0, 180) + "...";
    setQuoteCardText(textToShare);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between text-white overflow-hidden animate-fadeIn">
      
      {/* Top Navigation Bar */}
      <div className="h-16 px-4 sm:px-6 bg-zinc-900/90 border-b border-amber-500/20 flex items-center justify-between z-20">
        
        {/* Book Title & Back */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-800 text-zinc-300 hover:text-amber-300 hover:bg-zinc-700 transition-all cursor-pointer"
            title="Exit Reader"
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-base font-serif font-bold text-amber-200 truncate max-w-xs sm:max-w-md">
              {book.title}
            </h2>
            <p className="text-[11px] font-mono text-zinc-400">
              Page {currentPage} of {totalPages} • By {book.author}
            </p>
          </div>
        </div>

        {/* Reader Controls Toolbar */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* TOC Toggle */}
          <button
            onClick={() => setShowTOC(!showTOC)}
            className={`p-2 rounded-lg border text-xs flex items-center gap-1 transition-all ${
              showTOC ? "bg-amber-500/20 text-amber-300 border-amber-500/40" : "bg-zinc-800/80 border-zinc-700 text-zinc-300"
            }`}
            title="Table of Contents"
          >
            <List className="w-4 h-4" />
            <span className="hidden md:inline">Index</span>
          </button>

          {/* Search Toggle */}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`p-2 rounded-lg border text-xs flex items-center gap-1 transition-all ${
              showSearch ? "bg-amber-500/20 text-amber-300 border-amber-500/40" : "bg-zinc-800/80 border-zinc-700 text-zinc-300"
            }`}
            title="Search Book"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Bookmark Button */}
          <button
            onClick={() => toggleBookmark(currentPage)}
            className={`p-2 rounded-lg border text-xs transition-all ${
              bookmarks.includes(currentPage)
                ? "bg-amber-500 text-black border-amber-400 font-bold"
                : "bg-zinc-800/80 border-zinc-700 text-zinc-300"
            }`}
            title="Bookmark Page"
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>

          {/* Auto Flip Toggle */}
          <button
            onClick={() => setIsAutoFlip(!isAutoFlip)}
            className={`p-2 rounded-lg border text-xs transition-all ${
              isAutoFlip ? "bg-amber-500/30 text-amber-300 border-amber-500" : "bg-zinc-800/80 border-zinc-700 text-zinc-300"
            }`}
            title={isAutoFlip ? "Stop Auto Flip" : "Start Auto Flip"}
          >
            <RotateCw className={`w-4 h-4 ${isAutoFlip ? "animate-spin" : ""}`} />
          </button>

          {/* Themes Switcher */}
          <div className="hidden sm:flex items-center gap-1 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
            <button
              onClick={() => setTheme("night")}
              className={`p-1.5 rounded ${theme === "night" ? "bg-amber-500/20 text-amber-300" : "text-zinc-400"}`}
              title="Night Mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("sepia")}
              className={`p-1.5 rounded ${theme === "sepia" ? "bg-amber-500/20 text-amber-300" : "text-zinc-400"}`}
              title="Sepia Mode"
            >
              <Coffee className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded ${theme === "light" ? "bg-amber-500/20 text-amber-300" : "text-zinc-400"}`}
              title="Light Mode"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Font Controls */}
          <div className="hidden md:flex items-center gap-1 bg-zinc-950 px-2 py-1 rounded-lg border border-zinc-800 text-xs font-mono">
            <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="p-1 text-zinc-400 hover:text-amber-300">A-</button>
            <span className="text-amber-300 px-1">{fontSize}px</span>
            <button onClick={() => setFontSize(Math.min(28, fontSize + 2))} className="p-1 text-zinc-400 hover:text-amber-300">A+</button>
          </div>

          {/* Share Quote Card Button */}
          <button
            onClick={handleGenerateQuoteCard}
            className="p-2 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-amber-300 transition-all"
            title="Generate Quote Card"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-zinc-800/80 border border-zinc-700 text-zinc-300 hover:text-amber-300 transition-all"
            title="Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

        </div>

      </div>

      {/* Main Reading Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
        
        {/* TOC Sidebar Drawer */}
        {showTOC && (
          <div className="absolute top-4 left-4 bottom-4 w-72 z-40 bg-zinc-900 border border-amber-500/30 rounded-2xl p-4 shadow-2xl overflow-y-auto animate-slideRight">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="font-serif font-bold text-amber-300 text-sm">Table of Contents</h3>
              <button onClick={() => setShowTOC(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {book.pages.map((p) => (
                <button
                  key={p.pageNumber}
                  onClick={() => {
                    handlePageChange(p.pageNumber);
                    setShowTOC(false);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg text-xs transition-all flex items-center justify-between ${
                    currentPage === p.pageNumber
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold"
                      : "bg-zinc-950/60 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  <span className="truncate pr-2">{p.chapterTitle || `Page ${p.pageNumber}`}</span>
                  <span className="font-mono text-[10px] text-amber-500">p.{p.pageNumber}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Drawer */}
        {showSearch && (
          <div className="absolute top-4 right-4 z-40 w-80 bg-zinc-900 border border-amber-500/30 rounded-2xl p-4 shadow-2xl animate-slideLeft">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-3">
              <h3 className="font-serif font-bold text-amber-300 text-xs">Search in Book</h3>
              <button onClick={() => setShowSearch(false)} className="text-zinc-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type word or phrase..."
              className="w-full p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-amber-200 placeholder-zinc-500 mb-3"
            />
            <div className="max-h-60 overflow-y-auto space-y-2">
              {book.pages.filter(p => p.text.toLowerCase().includes(searchQuery.toLowerCase())).map((match) => (
                <button
                  key={match.pageNumber}
                  onClick={() => {
                    handlePageChange(match.pageNumber);
                    setShowSearch(false);
                  }}
                  className="w-full text-left p-2 rounded bg-zinc-950 text-xs text-zinc-300 hover:border-amber-500/40 border border-transparent"
                >
                  <div className="font-mono text-[10px] text-amber-400">Page {match.pageNumber}</div>
                  <div className="truncate text-zinc-400 text-[11px]">{match.text}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Realistic 3D Open Book Canvas */}
        <div 
          className={`relative w-full max-w-4xl min-h-[500px] sm:min-h-[600px] rounded-2xl border transition-all duration-500 p-6 sm:p-12 flex flex-col justify-between shadow-2xl ${getThemeStyles()}`}
          style={{
            zoom: `${zoomLevel}%`,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 40px rgba(0,0,0,0.15)"
          }}
        >
          {/* Middle Spine Indentation Shadow */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/10 via-black/25 to-black/10 pointer-events-none hidden sm:block" />

          {/* Book Header info */}
          <div className="flex items-center justify-between pb-4 border-b border-current/10 text-xs font-serif italic">
            <span>{book.title}</span>
            <span>{activePageObj.chapterTitle || `Page ${currentPage}`}</span>
          </div>

          {/* Main Reading Page Content */}
          <div className="my-6 space-y-4 font-serif leading-relaxed select-text" style={{ fontSize: `${fontSize}px` }}>
            {activePageObj.imageUrl && (
              <img src={activePageObj.imageUrl} alt="Page Visual" className="w-full max-h-60 object-cover rounded-xl my-4 border border-current/10" />
            )}
            <div className="whitespace-pre-line">
              {activePageObj.text}
            </div>
          </div>

          {/* Page Footer */}
          <div className="pt-4 border-t border-current/10 flex items-center justify-between text-xs font-mono opacity-80">
            <span>NazmVerse 3D Edition</span>
            <span>Page {currentPage} of {totalPages}</span>
          </div>

        </div>

      </div>

      {/* Bottom Floating Navigation Toolbar */}
      <div className="h-20 px-4 sm:px-8 bg-zinc-900/90 border-t border-amber-500/20 flex items-center justify-between z-20">
        
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg bg-zinc-800 disabled:opacity-30 hover:bg-zinc-700 text-amber-300 transition-all cursor-pointer"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 disabled:opacity-30 hover:bg-amber-500/30 transition-all flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Prev</span>
          </button>
        </div>

        {/* Progress Bar & Jump To Page */}
        <div className="flex-1 max-w-xs sm:max-w-md mx-4 flex flex-col items-center gap-1.5">
          <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800">
            <div 
              className="bg-gradient-to-r from-amber-500 to-amber-300 h-full transition-all duration-300"
              style={{ width: `${(currentPage / totalPages) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <span>{Math.round((currentPage / totalPages) * 100)}% Read</span>
            <span>•</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={currentPage}
              onChange={(e) => handlePageChange(Number(e.target.value))}
              className="w-12 text-center p-0.5 rounded bg-zinc-950 border border-zinc-800 text-amber-300 font-bold focus:outline-none"
            />
            <span>/ {totalPages}</span>
          </div>
        </div>

        {/* Next & Last Page */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold disabled:opacity-30 hover:scale-105 transition-all flex items-center gap-1 text-xs cursor-pointer"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg bg-zinc-800 disabled:opacity-30 hover:bg-zinc-700 text-amber-300 transition-all cursor-pointer"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Quote Card Generator Modal */}
      {quoteCardText && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-zinc-900 border border-amber-500/40 p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setQuoteCardText(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-1">
              <Sparkles className="w-6 h-6 text-amber-400 mx-auto" />
              <h3 className="text-lg font-serif font-bold text-amber-200">NazmVerse Share Card</h3>
              <p className="text-xs text-zinc-400">Share your favorite verse or quote</p>
            </div>

            {/* Render Card Preview */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-amber-950 via-zinc-950 to-black border border-amber-500/30 text-center space-y-4 shadow-xl">
              <p className="text-lg font-serif italic text-amber-100/90 leading-relaxed">
                &ldquo;{quoteCardText}&rdquo;
              </p>
              <div className="pt-4 border-t border-amber-500/20 text-xs font-mono text-amber-400">
                — {book.title} by {book.author} | NazmVerse
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`"${quoteCardText}" — From ${book.title} on NazmVerse by Chirag Jangid`);
                  alert("Quote copied to clipboard!");
                  setQuoteCardText(null);
                }}
                className="px-5 py-2 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400"
              >
                Copy Quote Text
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
