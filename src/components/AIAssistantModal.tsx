import React, { useState } from "react";
import { Sparkles, X, Wand2, Copy, Check, RefreshCw, Feather, BookOpen, Compass } from "lucide-react";

interface AIAssistantModalProps {
  onClose: () => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ onClose }) => {
  const [prompt, setPrompt] = useState("");
  const [assistantType, setAssistantType] = useState<
    "poetry_assistant" | "grammar_flow" | "title_seo" | "summary" | "recommendation"
  >("poetry_assistant");
  const [style, setStyle] = useState<"creative" | "formal">("creative");
  const [loading, setLoading] = useState(false);
  const [resultText, setResultText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResultText("");

    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: prompt.trim(),
          type: assistantType,
          style,
        }),
      });

      const data = await res.json();
      if (data.error) {
        setResultText(`Error: ${data.error}`);
      } else {
        setResultText(data.result);
      }
    } catch (err: any) {
      setResultText(`Failed to connect to AI server: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (resultText) {
      navigator.clipboard.writeText(resultText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-3xl bg-zinc-900 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative my-8 text-white">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-amber-200">NazmVerse AI Studio</h2>
              <p className="text-[11px] font-mono text-zinc-400">Powered by Gemini AI • Nazm By Chirag</p>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Mode Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            onClick={() => setAssistantType("poetry_assistant")}
            className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1 transition-all ${
              assistantType === "poetry_assistant"
                ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-amber-200"
            }`}
          >
            <Feather className="w-4 h-4" />
            <span>Poetry & Rhyme</span>
          </button>

          <button
            onClick={() => setAssistantType("grammar_flow")}
            className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1 transition-all ${
              assistantType === "grammar_flow"
                ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-amber-200"
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>Grammar & Flow</span>
          </button>

          <button
            onClick={() => setAssistantType("title_seo")}
            className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1 transition-all ${
              assistantType === "title_seo"
                ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-amber-200"
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Title & SEO</span>
          </button>

          <button
            onClick={() => setAssistantType("summary")}
            className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1 transition-all ${
              assistantType === "summary"
                ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-amber-200"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>AI Summary</span>
          </button>

          <button
            onClick={() => setAssistantType("recommendation")}
            className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center gap-1 transition-all col-span-2 sm:col-span-1 ${
              assistantType === "recommendation"
                ? "bg-amber-500 text-black border-amber-400 font-bold shadow-md shadow-amber-500/20"
                : "bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-amber-200"
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Smart Recs</span>
          </button>
        </div>

        {/* Input Textarea */}
        <div className="space-y-2">
          <label className="block text-xs font-mono text-amber-400">
            {assistantType === "poetry_assistant" && "Enter a theme, starting line, or keywords (e.g., Jaipur sunset, unexpressed love in Hindi):"}
            {assistantType === "grammar_flow" && "Paste your drafted poetry or blog content to analyze rhythm, meter & grammar:"}
            {assistantType === "title_seo" && "Enter a summary of your book or blog post to generate titles & SEO tags:"}
            {assistantType === "summary" && "Paste book chapter or blog text to generate a literary summary:"}
            {assistantType === "recommendation" && "Describe your current mood or interest (e.g., romantic rainy evening poetry):"}
          </label>

          <textarea
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your literary prompt here..."
            className="w-full p-4 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs text-amber-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500/60 leading-relaxed font-serif"
          />
        </div>

        {/* Generate Button */}
        <div className="flex justify-end">
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-black font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 cursor-pointer"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin text-black" /> : <Wand2 className="w-4 h-4 text-black" />}
            <span>{loading ? "Generating..." : "Generate AI Output"}</span>
          </button>
        </div>

        {/* Results Output Box */}
        {resultText && (
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-950/30 via-zinc-950 to-black border border-amber-500/30 space-y-3 relative">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider">AI Generated Result</span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-xs text-amber-300 hover:text-amber-100 font-mono"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy Result"}</span>
              </button>
            </div>

            <div className="text-xs sm:text-sm font-serif italic text-amber-100/90 whitespace-pre-line leading-relaxed max-h-60 overflow-y-auto">
              {resultText}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
