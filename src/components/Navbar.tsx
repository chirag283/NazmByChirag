import React, { useState } from "react";
import { 
  BookOpen, 
  Feather, 
  PenTool, 
  Sparkles, 
  User, 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Search, 
  ShieldCheck,
  Compass,
  Camera,
  Menu,
  X,
  Home
} from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAI: () => void;
  onOpenSearch: () => void;
  userAvatar?: string;
  userName?: string;
  onEditPFP?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenAI,
  onOpenSearch,
  userAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  userName = "Chirag Jangid",
  onEditPFP
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "library", label: "3D Library", icon: BookOpen },
    { id: "poetry", label: "Poetry & Nazms", icon: Feather },
    { id: "blogs", label: "Blogs", icon: Compass },
    { id: "founder", label: "About NazmVerse", icon: User },
    { id: "dashboard", label: "Writer Studio", icon: PenTool },
    { id: "creator", label: "Creator Portal", icon: DollarSign },
    { id: "marketplace", label: "Marketplace", icon: ShoppingBag },
    { id: "community", label: "Community", icon: Users },
    { id: "admin", label: "Admin", icon: ShieldCheck },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-black/60 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Brand / Logo */}
          <div 
            onClick={() => handleTabChange("hero")}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-[#D4AF37] bg-black/40 backdrop-blur-md flex items-center justify-center rotate-45 shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-all">
              <span className="-rotate-45 font-serif text-lg sm:text-xl font-bold text-[#D4AF37]">N</span>
            </div>
            <div>
              <span className="text-lg sm:text-2xl font-serif font-bold tracking-[0.18em] text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-[#D4AF37]">
                NAZMVERSE
              </span>
              <span className="block text-[9px] sm:text-[10px] tracking-widest uppercase text-white/60 font-mono">
                3D Digital Publishing
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navItems.filter(i => i.id !== 'hero').map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/50 backdrop-blur-md shadow-md shadow-[#D4AF37]/10"
                      : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#D4AF37]" : "text-white/50"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2 sm:p-2.5 rounded-full bg-white/5 text-white/80 border border-white/10 hover:border-[#D4AF37]/50 hover:text-amber-200 backdrop-blur-md transition-all flex items-center gap-1.5 text-xs px-3 sm:px-3.5 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden sm:inline font-mono text-[11px] text-white/60 uppercase tracking-wider">Search</span>
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAI}
              className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-amber-600 text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#D4AF37]/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-black animate-spin" style={{ animationDuration: '6s' }} />
              <span>AI Studio</span>
            </button>

            {/* User Profile Avatar with PFP Edit Option */}
            <div className="relative flex items-center gap-2 pl-2 border-l border-white/10">
              <button
                onClick={onEditPFP}
                title="Edit Profile Picture (PFP)"
                className="relative group p-0.5 rounded-full bg-gradient-to-tr from-[#D4AF37] via-amber-300 to-amber-600 hover:scale-105 transition-all cursor-pointer"
              >
                <img
                  src={userAvatar}
                  alt={userName}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover bg-black"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-md group-hover:scale-110 transition-transform">
                  <Camera className="w-2.5 h-2.5" />
                </div>
              </button>
            </div>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-white/5 border border-white/10 text-white/80 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF37]" /> : <Menu className="w-5 h-5 text-[#D4AF37]" />}
            </button>

          </div>
        </div>

        {/* Mobile / Tablet Top Scroll Bar */}
        <div className="lg:hidden flex overflow-x-auto gap-2 px-4 py-2 border-t border-white/10 no-scrollbar bg-black/60 backdrop-blur-xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-wider transition-all ${
                  isActive
                    ? "bg-[#D4AF37] text-black font-bold shadow-md shadow-[#D4AF37]/20"
                    : "bg-white/5 text-white/70 border border-white/10"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-black" : "text-[#D4AF37]"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Collapsible Full-Screen Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[100px] z-50 bg-black/95 border-b border-[#D4AF37]/30 backdrop-blur-2xl p-6 shadow-2xl animate-fadeIn">
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id)}
                    className={`flex items-center gap-2.5 p-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all ${
                      isActive
                        ? "bg-[#D4AF37] text-black font-bold"
                        : "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? "text-black" : "text-[#D4AF37]"}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
              <button
                onClick={() => {
                  onEditPFP?.();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-[#D4AF37] border border-[#D4AF37]/40"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Edit PFP</span>
              </button>

              <button
                onClick={() => {
                  onOpenAI();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4AF37] text-black font-bold"
              >
                <Sparkles className="w-3.5 h-3.5 text-black" />
                <span>AI Studio</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Floating Bottom Navigation Bar for Mobile Phones & Tablets */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 bg-black/80 border border-[#D4AF37]/40 rounded-full backdrop-blur-xl p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center justify-around">
        <button
          onClick={() => handleTabChange("hero")}
          className={`flex flex-col items-center gap-0.5 p-2 rounded-full transition-all ${
            activeTab === "hero" ? "text-[#D4AF37] scale-110" : "text-white/60 hover:text-white"
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[9px] font-mono uppercase tracking-wider">Home</span>
        </button>

        <button
          onClick={() => handleTabChange("library")}
          className={`flex flex-col items-center gap-0.5 p-2 rounded-full transition-all ${
            activeTab === "library" ? "text-[#D4AF37] scale-110" : "text-white/60 hover:text-white"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span className="text-[9px] font-mono uppercase tracking-wider">3D Library</span>
        </button>

        <button
          onClick={() => handleTabChange("poetry")}
          className={`flex flex-col items-center gap-0.5 p-2 rounded-full transition-all ${
            activeTab === "poetry" ? "text-[#D4AF37] scale-110" : "text-white/60 hover:text-white"
          }`}
        >
          <Feather className="w-4 h-4" />
          <span className="text-[9px] font-mono uppercase tracking-wider">Poetry</span>
        </button>

        <button
          onClick={() => handleTabChange("dashboard")}
          className={`flex flex-col items-center gap-0.5 p-2 rounded-full transition-all ${
            activeTab === "dashboard" ? "text-[#D4AF37] scale-110" : "text-white/60 hover:text-white"
          }`}
        >
          <PenTool className="w-4 h-4" />
          <span className="text-[9px] font-mono uppercase tracking-wider">Studio</span>
        </button>

        <button
          onClick={onEditPFP}
          className="flex flex-col items-center gap-0.5 p-2 rounded-full text-white/60 hover:text-[#D4AF37] transition-all"
        >
          <Camera className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-[9px] font-mono uppercase tracking-wider">PFP</span>
        </button>
      </div>
    </>
  );
};
