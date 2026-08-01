import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { BookOpen, Feather, Compass, PenTool, Sparkles, ArrowRight } from "lucide-react";

interface Hero3DBookProps {
  onNavigate: (tab: string) => void;
  onOpenBook: (bookId: string) => void;
}

export const Hero3DBook: React.FC<Hero3DBookProps> = ({ onNavigate, onOpenBook }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // Three.js Scene Setup
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.08);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, 4.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mountRef.current.appendChild(renderer.domElement);

    // Warm Candle Light & Ambient Lights
    const ambientLight = new THREE.AmbientLight(0xfff4e0, 0.4);
    scene.add(ambientLight);

    const candleLight = new THREE.PointLight(0xffaa33, 2.8, 12);
    candleLight.position.set(1.5, 2.2, 1);
    candleLight.castShadow = true;
    scene.add(candleLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.4);
    rimLight.position.set(-3, 4, -2);
    scene.add(rimLight);

    // Wooden Desk Surface
    const deskGeo = new THREE.BoxGeometry(6, 0.2, 4);
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x1f140e,
      roughness: 0.8,
      metalness: 0.1,
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.set(0, -0.6, 0);
    desk.receiveShadow = true;
    scene.add(desk);

    // 3D Hardcover Book Group
    const bookGroup = new THREE.Group();
    bookGroup.position.set(0, -0.2, 0);
    scene.add(bookGroup);

    // Book Cover
    const coverGeo = new THREE.BoxGeometry(1.6, 0.12, 2.2);
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x5a0d18, // Rich Crimson
      roughness: 0.4,
      metalness: 0.3,
    });
    const cover = new THREE.Mesh(coverGeo, coverMat);
    cover.castShadow = true;
    bookGroup.add(cover);

    // Gold Trim / Embossing on Cover
    const goldGeo = new THREE.BoxGeometry(1.4, 0.13, 2.0);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37, // Gold
      roughness: 0.2,
      metalness: 0.8,
    });
    const goldDecoration = new THREE.Mesh(goldGeo, goldMat);
    bookGroup.add(goldDecoration);

    // Book Pages Block
    const pagesGeo = new THREE.BoxGeometry(1.5, 0.1, 2.1);
    const pagesMat = new THREE.MeshStandardMaterial({
      color: 0xf4f0e6, // Warm Paper
      roughness: 0.9,
    });
    const pages = new THREE.Mesh(pagesGeo, pagesMat);
    pages.position.set(0, 0.02, 0);
    bookGroup.add(pages);

    // Dust Particles
    const particlesCount = 120;
    const particlesGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 8;
    }
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.025,
      color: 0xffe8aa,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(dustParticles);

    // Animation Loop
    let reqId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      reqId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Slow rotation & hover float
      bookGroup.rotation.y = Math.sin(elapsedTime * 0.4) * 0.2;
      bookGroup.position.y = -0.2 + Math.sin(elapsedTime * 1.2) * 0.05;

      // Candle flicker
      candleLight.intensity = 2.5 + Math.sin(elapsedTime * 8) * 0.3;

      // Particles gentle movement
      dustParticles.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener("resize", handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const handleBookClick = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => {
        onOpenBook("nazm-e-chirag");
      }, 400);
    }
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#050505] text-white pt-8 pb-16">
      
      {/* Ambient Background Accents */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-red-950/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-amber-950/15 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Main Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto">
        
        {/* Left Column: Titles & Platform Framing */}
        <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
          
          <div className="inline-block px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] backdrop-blur-md">
            3D Digital Publishing Platform • NazmVerse
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-7xl font-serif font-normal leading-[0.95] tracking-tight">
              Where Words <br />
              Become <span className="text-[#D4AF37] italic font-serif">Worlds.</span>
            </h1>
            <p className="text-base sm:text-xl font-serif italic text-white/70 max-w-md mx-auto lg:mx-0 border-l-2 border-red-800/80 pl-5 py-2 text-left">
              &ldquo;Some stories are written with ink...<br />
              Mine are written with emotions.&rdquo;
            </p>
          </div>

          <p className="text-sm text-white/60 font-light leading-relaxed max-w-lg mx-auto lg:mx-0">
            NazmVerse is an open digital library, 3D hardcover reader, and publishing ecosystem. Read classical Hindi & Urdu Nazms, explore long-form essays, write with AI assistance, and publish your books.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            
            <button
              onClick={() => onNavigate("library")}
              className="h-13 px-8 bg-red-900/20 border border-red-700/50 backdrop-blur-xl rounded-full flex items-center gap-3 text-sm uppercase tracking-widest font-semibold hover:bg-red-900/40 hover:border-red-600 transition-all cursor-pointer shadow-xl shadow-red-950/30 text-[#D4AF37]"
            >
              <BookOpen className="w-4 h-4 text-[#D4AF37]" />
              <span>3D Library</span>
            </button>

            <button
              onClick={() => onNavigate("poetry")}
              className="h-13 px-7 bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-[#D4AF37]/40 rounded-full flex items-center gap-2.5 text-sm uppercase tracking-widest transition-all cursor-pointer"
            >
              <Feather className="w-4 h-4 text-[#D4AF37]" />
              <span>Poetry & Nazms</span>
            </button>

            <button
              onClick={() => onNavigate("blogs")}
              className="h-13 px-7 bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 rounded-full flex items-center gap-2.5 text-sm uppercase tracking-widest transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#D4AF37]" />
              <span>Blogs</span>
            </button>

            <button
              onClick={() => onNavigate("dashboard")}
              className="h-13 px-7 bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 rounded-full flex items-center gap-2.5 text-sm uppercase tracking-widest text-red-200 transition-all cursor-pointer"
            >
              <PenTool className="w-4 h-4 text-red-400" />
              <span>Publish</span>
            </button>

          </div>

          {/* Frosted Glass Stats Row */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <p className="text-2xl sm:text-3xl font-serif text-[#D4AF37]">12.4K</p>
              <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1">Reads & Engagements</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <p className="text-2xl sm:text-3xl font-serif text-white">500K+</p>
              <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1">Community Poets</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <p className="text-2xl sm:text-3xl font-serif text-[#D4AF37]">3D</p>
              <p className="text-[10px] uppercase tracking-wider text-white/50 mt-1">Immersive Reader</p>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive 3D Canvas & Frosted Glass Container */}
        <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
          
          <div className="relative w-full h-[400px] sm:h-[480px] rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden group">
            
            {/* Hardcover Studio Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#D4AF37] bg-white/5 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              <span>Interactive Hardcover Studio</span>
            </div>

            {/* Three.js Container */}
            <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* Click to Read Overlay Banner */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
              <button
                onClick={handleBookClick}
                className="flex items-center gap-3 px-8 py-3 rounded-full bg-[#D4AF37] text-black font-bold text-xs uppercase tracking-[0.15em] shadow-2xl shadow-[#D4AF37]/30 hover:bg-amber-300 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Open 3D Edition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
