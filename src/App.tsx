import React, { useState } from "react";
import { Book, BlogPost, PoetryPiece } from "./types";
import { INITIAL_BOOKS, INITIAL_BLOGS, INITIAL_POETRY, FOUNDER_INFO } from "./data/initialData";
import { Navbar } from "./components/Navbar";
import { Hero3DBook } from "./components/Hero3DBook";
import { FounderSection } from "./components/FounderSection";
import { Library3D } from "./components/Library3D";
import { BookReader3D } from "./components/BookReader3D";
import { BlogPlatform } from "./components/BlogPlatform";
import { PoetryPlatform } from "./components/PoetryPlatform";
import { PoetryEditor } from "./components/PoetryEditor";
import { WriterDashboard } from "./components/WriterDashboard";
import { AIAssistantModal } from "./components/AIAssistantModal";
import { CreatorProgram } from "./components/CreatorProgram";
import { Marketplace } from "./components/Marketplace";
import { Community } from "./components/Community";
import { AdminPanel } from "./components/AdminPanel";
import { ContactSection } from "./components/ContactSection";
import { PFPEditModal } from "./components/PFPEditModal";
import { Search, X, BookOpen, Feather, Compass } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("hero");
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [poetryList, setPoetryList] = useState<PoetryPiece[]>(INITIAL_POETRY);

  // User Profile & PFP State
  const [userProfile, setUserProfile] = useState({
    name: FOUNDER_INFO.name,
    avatar: FOUNDER_INFO.avatar,
    bio: FOUNDER_INFO.bio
  });
  const [showPFPEditModal, setShowPFPEditModal] = useState<boolean>(false);

  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [showPoetryEditor, setShowPoetryEditor] = useState<boolean>(false);
  const [showAIStudio, setShowAIStudio] = useState<boolean>(false);
  const [showGlobalSearch, setShowGlobalSearch] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const activeBookObj = books.find((b) => b.id === activeBookId);

  const handleAddBook = (newBook: Book) => {
    setBooks([newBook, ...books]);
  };

  const handleAddBlog = (newBlog: BlogPost) => {
    setBlogs([newBlog, ...blogs]);
  };

  const handleAddPoetry = (newPoetry: PoetryPiece) => {
    setPoetryList([newPoetry, ...poetryList]);
  };

  // Global Search Filter Results
  const matchingBooks = books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.category.toLowerCase().includes(searchQuery.toLowerCase()));
  const matchingBlogs = blogs.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.content.toLowerCase().includes(searchQuery.toLowerCase()));
  const matchingPoetry = poetryList.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.body.some(l => l.toLowerCase().includes(searchQuery.toLowerCase())));

  const handleTabSwitch = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#D4AF37] selection:text-black relative">
      
      {/* Background Ambient Glowing Orbs */}
      <div className="fixed top-0 left-1/4 w-[800px] h-[800px] bg-red-950/10 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-950/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabSwitch}
        onOpenAI={() => setShowAIStudio(true)}
        onOpenSearch={() => setShowGlobalSearch(true)}
        userAvatar={userProfile.avatar}
        userName={userProfile.name}
        onEditPFP={() => setShowPFPEditModal(true)}
      />

      {/* Main View Router */}
      <main className="transition-all duration-300 pb-24 lg:pb-8">
        {activeTab === "hero" && (
          <>
            <Hero3DBook
              onNavigate={handleTabSwitch}
              onOpenBook={(id) => setActiveBookId(id)}
            />
            <FounderSection
              userAvatar={userProfile.avatar}
              userName={userProfile.name}
              userBio={userProfile.bio}
              onEditPFP={() => setShowPFPEditModal(true)}
            />
            <Library3D
              books={books}
              onOpenBook={(id) => setActiveBookId(id)}
              onOpenAddBook={() => handleTabSwitch("dashboard")}
            />
          </>
        )}

        {activeTab === "library" && (
          <Library3D
            books={books}
            onOpenBook={(id) => setActiveBookId(id)}
            onOpenAddBook={() => handleTabSwitch("dashboard")}
          />
        )}

        {activeTab === "poetry" && (
          <PoetryPlatform
            poetryList={poetryList}
            onOpenPoetryEditor={() => setShowPoetryEditor(true)}
            onOpenAI={() => setShowAIStudio(true)}
          />
        )}

        {activeTab === "blogs" && (
          <BlogPlatform blogs={blogs} />
        )}

        {activeTab === "founder" && (
          <FounderSection
            userAvatar={userProfile.avatar}
            userName={userProfile.name}
            userBio={userProfile.bio}
            onEditPFP={() => setShowPFPEditModal(true)}
          />
        )}

        {activeTab === "dashboard" && (
          <WriterDashboard
            books={books}
            blogs={blogs}
            poetryList={poetryList}
            onAddBook={handleAddBook}
            onAddBlog={handleAddBlog}
            onOpenPoetryEditor={() => setShowPoetryEditor(true)}
            userAvatar={userProfile.avatar}
            userName={userProfile.name}
            onEditPFP={() => setShowPFPEditModal(true)}
          />
        )}

        {activeTab === "creator" && (
          <CreatorProgram />
        )}

        {activeTab === "marketplace" && (
          <Marketplace
            books={books}
            onOpenBook={(id) => setActiveBookId(id)}
          />
        )}

        {activeTab === "community" && (
          <Community />
        )}

        {activeTab === "admin" && (
          <AdminPanel />
        )}
      </main>

      {/* Footer Contact Section */}
      <ContactSection />

      {/* 3D Book Reader Overlay */}
      {activeBookObj && (
        <BookReader3D
          book={activeBookObj}
          onClose={() => setActiveBookId(null)}
        />
      )}

      {/* Poetry Editor Studio Overlay */}
      {showPoetryEditor && (
        <PoetryEditor
          onPublish={handleAddPoetry}
          onClose={() => setShowPoetryEditor(false)}
          onOpenAI={() => setShowAIStudio(true)}
        />
      )}

      {/* Gemini AI Studio Overlay */}
      {showAIStudio && (
        <AIAssistantModal
          onClose={() => setShowAIStudio(false)}
        />
      )}

      {/* Profile Picture (PFP) Edit Modal */}
      {showPFPEditModal && (
        <PFPEditModal
          currentAvatar={userProfile.avatar}
          currentName={userProfile.name}
          currentBio={userProfile.bio}
          onSave={(updated) => {
            setUserProfile((prev) => ({
              ...prev,
              avatar: updated.avatar,
              name: updated.name,
              bio: updated.bio
            }));
          }}
          onClose={() => setShowPFPEditModal(false)}
        />
      )}

      {/* Global Search Modal - Frosted Glass Theme */}
      {showGlobalSearch && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-black/60 border border-white/10 rounded-3xl p-6 space-y-6 shadow-2xl relative text-white backdrop-blur-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <Search className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif font-normal text-white text-lg">Global Search</h3>
              </div>
              <button onClick={() => setShowGlobalSearch(false)} className="text-white/60 hover:text-white p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books, blogs, nazms, and author works..."
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-sm text-amber-100 placeholder-white/40 focus:outline-none focus:border-[#D4AF37]/60"
            />

            <div className="max-h-80 overflow-y-auto space-y-4 pr-1">
              {searchQuery && (
                <>
                  {matchingBooks.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">3D Books ({matchingBooks.length})</div>
                      {matchingBooks.map(b => (
                        <div
                          key={b.id}
                          onClick={() => {
                            setActiveBookId(b.id);
                            setShowGlobalSearch(false);
                          }}
                          className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <div className="font-serif font-normal text-amber-200">{b.title}</div>
                            <div className="text-white/50">By {b.author}</div>
                          </div>
                          <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                      ))}
                    </div>
                  )}

                  {matchingBlogs.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Blogs ({matchingBlogs.length})</div>
                      {matchingBlogs.map(bg => (
                        <div
                          key={bg.id}
                          onClick={() => {
                            handleTabSwitch("blogs");
                            setShowGlobalSearch(false);
                          }}
                          className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <div className="font-serif font-normal text-amber-200">{bg.title}</div>
                            <div className="text-white/50">{bg.readTime}</div>
                          </div>
                          <Compass className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                      ))}
                    </div>
                  )}

                  {matchingPoetry.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Poetry ({matchingPoetry.length})</div>
                      {matchingPoetry.map(p => (
                        <div
                          key={p.id}
                          onClick={() => {
                            handleTabSwitch("poetry");
                            setShowGlobalSearch(false);
                          }}
                          className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs flex items-center justify-between cursor-pointer transition-all"
                        >
                          <div>
                            <div className="font-serif font-normal text-amber-200">{p.title}</div>
                            <div className="text-white/50">{p.category} ({p.language})</div>
                          </div>
                          <Feather className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
