import React, { useState } from "react";
import { Camera, Upload, Link, X, Check, Sparkles, User } from "lucide-react";

interface PFPEditModalProps {
  currentAvatar: string;
  currentName: string;
  currentBio?: string;
  onSave: (updated: { avatar: string; name: string; bio: string }) => void;
  onClose: () => void;
}

const PRESET_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
];

export const PFPEditModal: React.FC<PFPEditModalProps> = ({
  currentAvatar,
  currentName,
  currentBio = "",
  onSave,
  onClose
}) => {
  const [avatar, setAvatar] = useState(currentAvatar);
  const [name, setName] = useState(currentName);
  const [bio, setBio] = useState(currentBio);
  const [activeInputType, setActiveInputType] = useState<"upload" | "url" | "presets">("upload");
  const [urlInput, setUrlInput] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setAvatar(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlApply = () => {
    if (urlInput.trim()) {
      setAvatar(urlInput.trim());
      setUrlInput("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter a display name.");
      return;
    }
    onSave({ avatar, name: name.trim(), bio: bio.trim() });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="w-full max-w-lg bg-black/90 border border-[#D4AF37]/40 rounded-3xl p-5 sm:p-8 space-y-5 shadow-2xl relative text-white backdrop-blur-2xl max-h-[92vh] overflow-y-auto my-auto border-box">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Edit Profile Picture (PFP)</h3>
              <p className="text-[11px] font-mono text-white/60">Update your author avatar & profile details</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Avatar Preview */}
        <div className="flex flex-col items-center justify-center gap-3">
          <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#D4AF37] via-amber-200 to-amber-600 shadow-xl shadow-[#D4AF37]/20 group">
            <img
              src={avatar}
              alt="Avatar Preview"
              className="w-full h-full object-cover rounded-full bg-black/60"
            />
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-6 h-6 text-[#D4AF37]" />
            </div>
          </div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">
            Active Avatar Preview
          </span>
        </div>

        {/* Method Switcher Tabs */}
        <div className="flex items-center justify-center gap-2 bg-white/5 p-1 rounded-full border border-white/10 text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveInputType("upload")}
            className={`flex-1 py-1.5 px-3 rounded-full transition-all cursor-pointer ${
              activeInputType === "upload" ? "bg-[#D4AF37] text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            Upload Image
          </button>
          <button
            type="button"
            onClick={() => setActiveInputType("url")}
            className={`flex-1 py-1.5 px-3 rounded-full transition-all cursor-pointer ${
              activeInputType === "url" ? "bg-[#D4AF37] text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            Image URL
          </button>
          <button
            type="button"
            onClick={() => setActiveInputType("presets")}
            className={`flex-1 py-1.5 px-3 rounded-full transition-all cursor-pointer ${
              activeInputType === "presets" ? "bg-[#D4AF37] text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            Presets
          </button>
        </div>

        {/* Tab Input Area */}
        {activeInputType === "upload" && (
          <label className="relative block p-6 rounded-2xl border-2 border-dashed border-[#D4AF37]/30 hover:border-[#D4AF37]/70 bg-white/5 text-center space-y-2 transition-all cursor-pointer overflow-hidden group">
            <Upload className="w-8 h-8 text-[#D4AF37] mx-auto group-hover:scale-110 transition-transform" />
            <p className="text-xs text-white/80 font-medium">Click or drag photo to upload</p>
            <p className="text-[10px] text-white/40 font-mono">JPG, PNG, WEBP up to 5MB</p>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
          </label>
        )}

        {activeInputType === "url" && (
          <div className="space-y-2">
            <label className="text-xs font-mono text-[#D4AF37]">Paste Image URL</label>
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-amber-100 placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="button"
                onClick={handleUrlApply}
                className="px-4 py-3 rounded-xl bg-[#D4AF37] text-black font-bold text-xs hover:brightness-110 cursor-pointer"
              >
                Apply
              </button>
            </div>
          </div>
        )}

        {activeInputType === "presets" && (
          <div className="space-y-2">
            <label className="text-xs font-mono text-[#D4AF37]">Choose Preset Avatar</label>
            <div className="flex justify-center gap-3 py-2">
              {PRESET_AVATARS.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAvatar(url)}
                  className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                    avatar === url ? "border-[#D4AF37] scale-110 ring-2 ring-[#D4AF37]/50" : "border-white/10 hover:border-white/50"
                  }`}
                >
                  <img src={url} alt={`Preset ${idx}`} className="w-full h-full object-cover" />
                  {avatar === url && (
                    <div className="absolute inset-0 bg-[#D4AF37]/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-black font-bold" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Profile Info Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-white/10">
          <div>
            <label className="block text-xs font-mono text-[#D4AF37] mb-1">Author Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#D4AF37] mb-1">Bio / Tagline</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-white/10 text-white/80 text-xs font-semibold hover:bg-white/20 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-amber-400 to-amber-600 text-black font-bold text-xs shadow-lg shadow-[#D4AF37]/20 hover:brightness-110 cursor-pointer"
            >
              Save Profile & PFP
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
