import React from "react";
import { FOUNDER_INFO } from "../data/initialData";
import { Instagram, Linkedin, Github, Phone, Mail, MapPin, Feather, Sparkles } from "lucide-react";

export const ContactSection: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-12 border-t border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Brand & Social Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 p-[1.5px]">
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                  <Feather className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-serif font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500">
                  NAZMVERSE
                </span>
                <span className="block text-xs font-mono text-amber-500">Brand: Nazm By Chirag</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
              &ldquo;Some stories are written with ink... Mine are written with emotions.&rdquo;
              <br />
              An ultimate 3D digital library ecosystem designed for poets, authors, and literary enthusiasts worldwide.
            </p>

            <div className="text-xs font-mono text-zinc-500 space-y-1">
              <div>Founder: <strong>Chirag Jangid</strong></div>
              <div>Location: <strong>Jaipur, Rajasthan, India</strong></div>
              <div>Education: <strong>BCA & MCA Architect</strong></div>
            </div>
          </div>

          {/* Social Icons & Contact Cards */}
          <div className="lg:col-span-6 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400">Connect Directly</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              <a
                href={`https://instagram.com/${FOUNDER_INFO.socials.instagram.replace('@', '')}`}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Instagram className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold">Instagram</div>
                  <div className="text-[10px] text-zinc-400">{FOUNDER_INFO.socials.instagram}</div>
                </div>
              </a>

              <a
                href={`https://instagram.com/${FOUNDER_INFO.socials.personalInstagram}`}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Instagram className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold">Personal IG</div>
                  <div className="text-[10px] text-zinc-400">@{FOUNDER_INFO.socials.personalInstagram}</div>
                </div>
              </a>

              <a
                href={FOUNDER_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Linkedin className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold">LinkedIn</div>
                  <div className="text-[10px] text-zinc-400">Chirag Jangid</div>
                </div>
              </a>

              <a
                href={FOUNDER_INFO.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Github className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold">GitHub</div>
                  <div className="text-[10px] text-zinc-400">@chirag283</div>
                </div>
              </a>

              <a
                href={`https://wa.me/91${FOUNDER_INFO.socials.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold">WhatsApp</div>
                  <div className="text-[10px] text-zinc-400">+91 {FOUNDER_INFO.socials.whatsapp}</div>
                </div>
              </a>

              <a
                href={`mailto:${FOUNDER_INFO.socials.email}`}
                className="p-3.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all flex items-center gap-3 text-xs text-amber-200"
              >
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="truncate">
                  <div className="font-bold">Email</div>
                  <div className="text-[10px] text-zinc-400 truncate">{FOUNDER_INFO.socials.email}</div>
                </div>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 text-center text-xs font-mono text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} NazmVerse — Brand: Nazm By Chirag. Crafted by Chirag Jangid.</div>
          <div className="flex gap-4">
            <span>Jaipur, India</span>
            <span>•</span>
            <span>3D Digital Library Architecture</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
