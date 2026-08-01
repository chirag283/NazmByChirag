import React from "react";
import { FOUNDER_INFO } from "../data/initialData";
import { 
  Feather, 
  Palette, 
  GraduationCap, 
  MapPin, 
  Heart, 
  Instagram, 
  Linkedin, 
  Github, 
  Phone, 
  Mail, 
  ExternalLink,
  CheckCircle2,
  Camera
} from "lucide-react";

interface FounderSectionProps {
  userAvatar?: string;
  userName?: string;
  userBio?: string;
  onEditPFP?: () => void;
}

export const FounderSection: React.FC<FounderSectionProps> = ({
  userAvatar = FOUNDER_INFO.avatar,
  userName = FOUNDER_INFO.name,
  userBio = FOUNDER_INFO.bio,
  onEditPFP
}) => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Section Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-md">
          Platform Creator • About NazmVerse
        </div>
        <h2 className="text-4xl sm:text-6xl font-serif font-normal text-white tracking-tight">
          ABOUT <span className="text-[#D4AF37] italic font-serif">NAZMVERSE</span>
        </h2>
        <p className="text-white/60 font-mono text-xs tracking-widest uppercase">
          Creator: {userName} • Brand: {FOUNDER_INFO.brand}
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Avatar with PFP Edit Option & Quick Links */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#D4AF37]/40 via-white/10 to-transparent backdrop-blur-xl group">
            <div className="relative rounded-2xl overflow-hidden bg-black/60 border border-white/10 aspect-square">
              <img
                src={userAvatar}
                alt={userName}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-xl font-serif font-normal text-[#D4AF37]">{userName}</h3>
                <p className="text-xs font-mono text-white/70 mt-0.5">{FOUNDER_INFO.title}</p>
              </div>

              {/* Edit PFP Overlay Button */}
              {onEditPFP && (
                <button
                  onClick={onEditPFP}
                  className="absolute top-4 right-4 flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/70 border border-[#D4AF37] text-[#D4AF37] text-xs font-mono backdrop-blur-md hover:bg-[#D4AF37] hover:text-black transition-all cursor-pointer shadow-lg"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Edit PFP</span>
                </button>
              )}
            </div>
          </div>

          {/* Mission Quote Card */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl space-y-3">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>Platform Mission</span>
            </div>
            <blockquote className="text-base font-serif italic text-white/90 leading-relaxed">
              &ldquo;{FOUNDER_INFO.mission}&rdquo;
            </blockquote>
          </div>

          {/* Social Contact Links */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">
              Platform Channels
            </h4>
            <div className="space-y-2.5 text-xs text-white/80">
              
              <a
                href={`https://instagram.com/${FOUNDER_INFO.socials.instagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 transition-all text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-[#D4AF37]" />
                  <span>Instagram ({FOUNDER_INFO.socials.instagram})</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/40" />
              </a>

              <a
                href={FOUNDER_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 transition-all text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-4 h-4 text-[#D4AF37]" />
                  <span>LinkedIn</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/40" />
              </a>

              <a
                href={FOUNDER_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 transition-all text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-[#D4AF37]" />
                  <span>GitHub Repository</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/40" />
              </a>

              <a
                href={`https://wa.me/91${FOUNDER_INFO.socials.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 transition-all text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp (+91 {FOUNDER_INFO.socials.whatsapp})</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/40" />
              </a>

              <a
                href={`mailto:${FOUNDER_INFO.socials.email}`}
                className="flex items-center justify-between p-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 transition-all text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                  <span className="truncate">{FOUNDER_INFO.socials.email}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/40" />
              </a>

            </div>
          </div>

        </div>

        {/* Right Column: Platform Architecture & Creator Background */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Creator Profile */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
                <Feather className="w-4 h-4" />
                <span>Literary & Architectural Foundation</span>
              </div>
              {onEditPFP && (
                <button
                  onClick={onEditPFP}
                  className="px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/40 text-[#D4AF37] text-[11px] font-mono hover:bg-[#D4AF37] hover:text-black transition-all cursor-pointer"
                >
                  Edit Profile & PFP
                </button>
              )}
            </div>
            <h3 className="text-2xl font-serif font-normal text-white">Craft & Expertise</h3>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {FOUNDER_INFO.roles.map((role, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-amber-200 backdrop-blur-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Location Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Education Card */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-3">
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Degrees</span>
              </div>
              <h4 className="text-lg font-serif font-normal text-white">Technical Background</h4>
              <ul className="space-y-2 text-xs text-white/80 font-mono">
                <li className="p-3 rounded-xl bg-black/40 border border-white/10 text-[#D4AF37]">
                  🎓 {FOUNDER_INFO.education.bca}
                </li>
                <li className="p-3 rounded-xl bg-black/40 border border-white/10 text-[#D4AF37]">
                  🎓 {FOUNDER_INFO.education.mca}
                </li>
              </ul>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-3">
              <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>Base Studio</span>
              </div>
              <h4 className="text-lg font-serif font-normal text-white">Jaipur, Rajasthan, India</h4>
              <p className="text-xs text-white/60 leading-relaxed">
                Jaipur inspires every Nazm, Shayari, and software architecture built under the NazmVerse banner.
              </p>
            </div>

          </div>

          {/* Passions */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl space-y-4">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-mono uppercase tracking-wider">
              <Palette className="w-4 h-4" />
              <span>Creative Pursuits</span>
            </div>
            <h3 className="text-xl font-serif font-normal text-white">Hobbies & Inspirations</h3>
            <div className="flex flex-wrap gap-2">
              {FOUNDER_INFO.hobbies.map((hobby, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-full bg-black/40 border border-white/10 text-xs text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all"
                >
                  ✨ {hobby}
                </span>
              ))}
            </div>
          </div>

          {/* Platform Origin Story */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-[#D4AF37]/30 backdrop-blur-xl text-white/80 text-sm leading-relaxed space-y-3">
            <h3 className="text-lg font-serif font-normal text-[#D4AF37]">The Story Behind NazmVerse</h3>
            <p>{userBio}</p>
          </div>

        </div>

      </div>

    </section>
  );
};
