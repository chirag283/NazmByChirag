import React, { useState } from "react";
import { PoetryPiece } from "../types";
import { Feather, Heart, Share2, Sparkles, Volume2, PlusCircle, Copy, Check } from "lucide-react";

interface PoetryPlatformProps {
  poetryList: PoetryPiece[];
  onOpenPoetryEditor: () => void;
  onOpenAI: () => void;
}

export const PoetryPlatform: React.FC<PoetryPlatformProps> = ({
  poetryList,
  onOpenPoetryEditor,
  onOpenAI
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [likedMap, setLikedMap] = useState<{ [id: string]: boolean }>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPoetry = poetryList.filter((p) => {
    const matchLang = selectedLanguage === "All" || p.language === selectedLanguage;
    const matchCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchLang && matchCat;
  });

  const toggleLike = (id: string) => {
    setLikedMap({ ...likedMap, [id]: !likedMap[id] });
  };

  const handleCopyPoem = (p: PoetryPiece) => {
    const poemText = `${p.title}\nBy ${p.poet}\n\n${p.body.join("\n")}\n\n— Read on NazmVerse by Chirag Jangid`;
    navigator.clipboard.writeText(poemText);
    setCopiedId(p.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-amber-500/20">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-2">
            <Feather className="w-3.5 h-3.5 text-amber-400" />
            <span>Classical & Modern Verses</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
            POETRY & NAZMS
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Discover soul-stirring Hindi Nazms, Urdu Ghazals, Shayaris, and free verse by Chirag Jangid and community poets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAI}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs font-semibold hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>AI Rhyme & Meter Assistant</span>
          </button>

          <button
            onClick={onOpenPoetryEditor}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-semibold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-black" />
            <span>Compose Poetry</span>
          </button>
        </div>
      </div>

      {/* Language & Category Filters */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-amber-400 mr-2">Language:</span>
          {["All", "Hindi", "Urdu", "English", "Hinglish"].map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLanguage(lang)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                selectedLanguage === lang
                  ? "bg-amber-500 text-black font-bold"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-amber-200"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-amber-400 mr-2">Format:</span>
          {["All", "Nazm", "Ghazal", "Shayari", "Couplets", "Free Verse"].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all ${
                selectedCategory === cat
                  ? "bg-amber-500 text-black font-bold"
                  : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-amber-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Poetry Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPoetry.map((p) => (
          <div
            key={p.id}
            className={`group rounded-3xl p-8 bg-gradient-to-br ${p.backgroundGradient || "from-zinc-900 via-zinc-950 to-black"} border border-amber-500/30 hover:border-amber-500/70 shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between space-y-6 relative overflow-hidden`}
          >
            {/* Top Info */}
            <div className="flex items-center justify-between text-xs font-mono text-amber-400/90 pb-4 border-b border-white/10">
              <span className="uppercase tracking-widest">{p.category} • {p.language}</span>
              <span>{p.publishedDate}</span>
            </div>

            {/* Title & Verses */}
            <div className="space-y-4">
              <h3 className="text-2xl font-serif font-bold text-amber-200 tracking-wide">
                {p.title}
              </h3>

              <div className="text-amber-100/90 font-serif leading-relaxed text-base sm:text-lg whitespace-pre-line italic">
                {p.body.map((line, idx) => (
                  <p key={idx} className={line === "" ? "h-3" : "py-0.5"}>
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {/* Poet & Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <div>
                <span className="text-zinc-400">Poet:</span>{" "}
                <strong className="text-amber-300">{p.poet}</strong>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleLike(p.id)}
                  className={`p-2 rounded-full border transition-all ${
                    likedMap[p.id] ? "bg-red-500/20 text-red-400 border-red-500/40" : "bg-black/40 border-zinc-800 text-zinc-400 hover:text-red-400"
                  }`}
                  title="Like Poetry"
                >
                  <Heart className={`w-3.5 h-3.5 ${likedMap[p.id] ? "fill-red-500" : ""}`} />
                </button>

                <button
                  onClick={() => handleCopyPoem(p)}
                  className="p-2 rounded-full bg-black/40 border border-zinc-800 text-zinc-400 hover:text-amber-300 transition-all"
                  title="Copy Verses"
                >
                  {copiedId === p.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
