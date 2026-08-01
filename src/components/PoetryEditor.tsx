import React, { useState } from "react";
import { PoetryPiece } from "../types";
import { Feather, Sparkles, X, Check, Eye, Wand2 } from "lucide-react";

interface PoetryEditorProps {
  onPublish: (poetry: PoetryPiece) => void;
  onClose: () => void;
  onOpenAI: () => void;
}

export const PoetryEditor: React.FC<PoetryEditorProps> = ({ onPublish, onClose, onOpenAI }) => {
  const [title, setTitle] = useState("");
  const [poet, setPoet] = useState("Chirag Jangid");
  const [category, setCategory] = useState<"Nazm" | "Shayari" | "Ghazal" | "Couplets" | "Free Verse">("Nazm");
  const [language, setLanguage] = useState<"Hindi" | "Urdu" | "English" | "Hinglish">("Hindi");
  const [bodyText, setBodyText] = useState("");
  const [fontStyle, setFontStyle] = useState("serif");
  const [bgGradient, setBgGradient] = useState("from-amber-950/60 via-zinc-950 to-black");
  const [isPreview, setIsPreview] = useState(false);

  const gradients = [
    { label: "Royal Crimson", value: "from-red-950/60 via-zinc-950 to-black" },
    { label: "Warm Gold", value: "from-amber-950/60 via-zinc-950 to-black" },
    { label: "Deep Twilight", value: "from-slate-900 via-zinc-950 to-black" },
    { label: "Emerald Solace", value: "from-emerald-950/60 via-zinc-950 to-black" },
  ];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !bodyText.trim()) {
      alert("Please enter both title and poetry content.");
      return;
    }

    const lines = bodyText.split("\n");
    const newPoetry: PoetryPiece = {
      id: `p-${Date.now()}`,
      title: title.trim(),
      poet: poet.trim() || "Chirag Jangid",
      category,
      language,
      publishedDate: new Date().toISOString().split("T")[0],
      likes: 0,
      shares: 0,
      backgroundGradient: bgGradient,
      tags: [category, language, "Poetry"],
      body: lines,
    };

    onPublish(newPoetry);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-4xl bg-zinc-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Feather className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-serif font-bold text-amber-200">NazmVerse Poetry Studio</h2>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Editor Form / Preview Split */}
        <form onSubmit={handlePublish} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Poem Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Jaipur Ki Shaam"
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Poet Name</label>
              <input
                type="text"
                required
                value={poet}
                onChange={(e) => setPoet(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Format</label>
              <select
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none focus:border-amber-500/60"
              >
                <option value="Nazm">Nazm</option>
                <option value="Ghazal">Ghazal</option>
                <option value="Shayari">Shayari</option>
                <option value="Couplets">Couplets</option>
                <option value="Free Verse">Free Verse</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Language</label>
              <select
                value={language}
                onChange={(e: any) => setLanguage(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none focus:border-amber-500/60"
              >
                <option value="Hindi">Hindi (हिन्दी)</option>
                <option value="Urdu">Urdu (اردو / Roman)</option>
                <option value="English">English</option>
                <option value="Hinglish">Hinglish</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-amber-400 mb-1">Background Theme</label>
              <select
                value={bgGradient}
                onChange={(e) => setBgGradient(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 focus:outline-none focus:border-amber-500/60"
              >
                {gradients.map((g) => (
                  <option key={g.label} value={g.value}>{g.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Poetry Body Input */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-mono text-amber-400">Poetry Content (Couplets & Verses)</label>
              <button
                type="button"
                onClick={onOpenAI}
                className="text-xs text-amber-300 hover:text-amber-100 flex items-center gap-1 font-mono cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5 text-amber-400" />
                <span>AI Poetry Helper</span>
              </button>
            </div>
            <textarea
              required
              rows={8}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder={`Kagaz Pe Bikhri Hai Syahi Kuch Iss Tarah...\n\n(Separate couplets with blank lines)`}
              className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-sm font-serif italic text-amber-100 leading-relaxed placeholder-zinc-600 focus:outline-none focus:border-amber-500/60"
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
            <button
              type="button"
              onClick={() => setIsPreview(!isPreview)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-800 text-amber-200 text-xs hover:bg-zinc-700"
            >
              <Eye className="w-4 h-4" />
              <span>{isPreview ? "Hide Preview" : "Live Card Preview"}</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-zinc-800 text-zinc-300 font-semibold text-xs hover:bg-zinc-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition-all cursor-pointer"
              >
                Publish Poetry
              </button>
            </div>
          </div>

        </form>

        {/* Live Card Preview Drawer */}
        {isPreview && (
          <div className="pt-4 border-t border-amber-500/20 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400">Real-time Card Preview</h4>
            <div className={`rounded-3xl p-8 bg-gradient-to-br ${bgGradient} border border-amber-500/40 text-amber-100 font-serif italic text-base leading-relaxed space-y-4`}>
              <h3 className="text-xl font-bold not-italic text-amber-200">{title || "Untitled Poem"}</h3>
              <div className="whitespace-pre-line">
                {bodyText || "Your verses will render here in real-time."}
              </div>
              <div className="pt-2 text-xs font-mono not-italic text-zinc-400 border-t border-white/10">
                Poet: {poet} • {category} ({language})
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
