import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Smartphone, 
  QrCode, 
  Keyboard, 
  Monitor, 
  Globe, 
  Lock,
  Menu,
  X
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { VPN_STEPS } from './constants';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- 3D Background Component ---
const ThreeBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Create a floating particle field
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 5000; i++) {
      vertices.push(
        THREE.MathUtils.randFloatSpread(2000),
        THREE.MathUtils.randFloatSpread(2000),
        THREE.MathUtils.randFloatSpread(2000)
      );
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    
    const material = new THREE.PointsMaterial({ 
      color: 0x4f46e5, 
      size: 2, 
      transparent: true, 
      opacity: 0.4 
    });
    
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    camera.position.z = 1000;

    const animate = () => {
      requestAnimationFrame(animate);
      points.rotation.x += 0.0005;
      points.rotation.y += 0.0005;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 -z-10 bg-[#050505]" />;
};

// --- 3D Tilt Card Component ---
const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      style={{ perspective: 1000 }}
      className={cn("relative transition-all duration-200", className)}
    >
      {children}
    </motion.div>
  );
};

// --- Main App Component ---
export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const totalSteps = VPN_STEPS.length;

  const isRtl = lang === 'ar';

  // Set initial sidebar state based on screen size
  useEffect(() => {
    if (window.innerWidth >= 768) {
      setIsSidebarOpen(true);
    }
  }, []);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') isRtl ? prevStep() : nextStep();
      if (e.key === 'ArrowLeft') isRtl ? nextStep() : prevStep();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRtl]);

  const stepIcons = [
    Smartphone,
    QrCode,
    Keyboard,
    Monitor,
    Globe,
    Lock
  ];

  const t = {
    en: {
      title: "VPN Configuration Guide for Asiacell",
      live: "LIVE TRAINING",
      modules: "Training Modules",
      step: "Step",
      module: "Module",
      next: "Next Step",
      prev: "Previous",
      finish: "Finish Guide",
      secure: "Secure Preview"
    },
    ar: {
      title: "دليل إعداد VPN لآسيا سيل",
      live: "تدريب مباشر",
      modules: "وحدات التدريب",
      step: "الخطوة",
      module: "الوحدة",
      next: "الخطوة التالية",
      prev: "السابق",
      finish: "إنهاء الدليل",
      secure: "معاينة آمنة"
    }
  }[lang];

  return (
    <div 
      className={cn(
        "min-h-screen text-white font-sans selection:bg-indigo-500/30 overflow-hidden flex flex-col",
        isRtl ? "font-['Tajawal',_sans-serif]" : ""
      )}
      dir={isRtl ? "rtl" : "ltr"}
    >
      <ThreeBackground />

      {/* Navigation Bar */}
      <nav className="h-16 border-b border-white/10 backdrop-blur-md bg-black/20 flex items-center justify-between px-3 md:px-6 z-50 shrink-0">
        <div className="flex items-center gap-2 md:gap-3 overflow-hidden min-w-0">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-semibold tracking-tight text-xs md:text-lg truncate max-w-[120px] sm:max-w-none">{t.title}</h1>
            <p className="text-[8px] md:text-[10px] text-white/40 font-medium -mt-0.5 tracking-wider truncate">
              {isRtl ? 'بواسطة' : 'By'} Aram Khalid
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 md:gap-4 shrink-0">
          <button 
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="px-2 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-[9px] md:text-xs font-bold transition-colors border border-white/10"
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
          
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-xs font-mono text-white/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.live}
          </div>
          
          <div className="flex items-center gap-1 md:gap-2">
            <button 
              onClick={isRtl ? nextStep : prevStep}
              disabled={isRtl ? currentStep === totalSteps - 1 : currentStep === 0}
              className="p-1 md:p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              {isRtl ? <ChevronRight className="w-4 h-4 md:w-5 md:h-5" /> : <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />}
            </button>
            <div className="text-[9px] md:text-sm font-medium w-6 md:w-12 text-center">
              {currentStep + 1}/{totalSteps}
            </div>
            <button 
              onClick={isRtl ? prevStep : nextStep}
              disabled={isRtl ? currentStep === 0 : currentStep === totalSteps - 1}
              className="p-1 md:p-2 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" /> : <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />}
            </button>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 md:hidden rounded-full hover:bg-white/10 z-50"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar Overlay for Mobile */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
            />
          )}
        </AnimatePresence>

        {/* Sidebar */}
        <aside 
          className={cn(
            "fixed md:relative z-40 w-72 h-full bg-black/80 md:bg-black/40 backdrop-blur-xl border-white/10 transition-transform duration-500 ease-in-out",
            isRtl ? "border-l right-0" : "border-r left-0",
            isSidebarOpen ? "translate-x-0" : (isRtl ? "translate-x-full" : "-translate-x-full"),
            "md:translate-x-0"
          )}
        >
          <div className="p-6 space-y-1 overflow-y-auto h-full">
            <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-4">{t.modules}</p>
            {VPN_STEPS.map((step, idx) => {
              const Icon = stepIcons[idx];
              const isActive = currentStep === idx;
              const isCompleted = currentStep > idx;

              return (
                <button
                  key={step.id}
                  onClick={() => {
                    setCurrentStep(idx);
                    if (window.innerWidth < 768) setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-4 p-3 rounded-xl transition-all group relative overflow-hidden",
                    isActive ? "bg-indigo-600/20 border border-indigo-500/30" : "hover:bg-white/5 border border-transparent"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center transition-colors shrink-0",
                    isActive ? "bg-indigo-600 text-white" : "bg-white/5 text-white/40 group-hover:text-white/70"
                  )}>
                    {isCompleted ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <div className={cn("text-left", isRtl && "text-right")}>
                    <p className={cn(
                      "text-xs font-semibold transition-colors",
                      isActive ? "text-white" : "text-white/50 group-hover:text-white"
                    )}>
                      {t.step} {idx + 1}
                    </p>
                    <p className={cn(
                      "text-[11px] line-clamp-1 transition-colors",
                      isActive ? "text-indigo-200" : "text-white/30 group-hover:text-white/50"
                    )}>
                      {step.title[lang]}
                    </p>
                  </div>
                  {isActive && (
                    <motion.div 
                      layoutId="active-indicator"
                      className={cn("absolute top-0 bottom-0 w-1 bg-indigo-500", isRtl ? "right-0" : "left-0")}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-12 flex flex-col items-center">
          <div className="max-w-5xl w-full space-y-6 md:space-y-8">
            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden shrink-0">
              <motion.div 
                className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                transition={{ type: 'spring', stiffness: 50, damping: 20 }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isRtl ? 20 : -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start lg:items-center"
              >
                {/* Text Content */}
                <div className={cn("space-y-4 md:space-y-6 order-2 lg:order-1", isRtl ? "text-right" : "text-left")}>
                  <div className="space-y-1 md:space-y-2">
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-indigo-400 font-mono text-[9px] md:text-xs tracking-widest uppercase"
                    >
                      {t.module} {currentStep + 1}
                    </motion.span>
                    <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                      {VPN_STEPS[currentStep].title[lang]}
                    </h2>
                  </div>
                  
                  <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/60 leading-relaxed font-light whitespace-pre-line">
                    {VPN_STEPS[currentStep].longDescription[lang]}
                  </p>

                  {VPN_STEPS[currentStep].links && (
                    <div className={cn("flex flex-wrap gap-2 md:gap-3 pt-1 md:pt-2", isRtl && "flex-row-reverse")}>
                      {VPN_STEPS[currentStep].links[lang].map((link, i) => (
                        <a
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 md:px-4 py-1.5 md:py-2 bg-indigo-500/20 border border-indigo-500/30 rounded-lg md:rounded-xl text-[10px] md:text-xs font-semibold hover:bg-indigo-500/40 transition-all flex items-center gap-2"
                        >
                          <Smartphone className="w-3 h-3" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className={cn("flex flex-wrap gap-2 md:gap-4 pt-2 md:pt-4", isRtl && "flex-row-reverse")}>
                    <button 
                      onClick={nextStep}
                      disabled={currentStep === totalSteps - 1}
                      className="flex-1 sm:flex-none px-4 sm:px-8 py-2.5 sm:py-4 bg-white text-black rounded-full font-semibold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group text-xs sm:text-base"
                    >
                      {currentStep === totalSteps - 1 ? t.finish : t.next}
                      <div className={cn("transition-transform", isRtl ? "group-hover:-translate-x-1" : "group-hover:translate-x-1")}>
                        {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </div>
                    </button>
                    <button 
                      onClick={prevStep}
                      disabled={currentStep === 0}
                      className="flex-1 sm:flex-none px-4 sm:px-8 py-2.5 sm:py-4 bg-white/5 border border-white/10 rounded-full font-semibold hover:bg-white/10 transition-all disabled:opacity-30 text-xs sm:text-base"
                    >
                      {t.prev}
                    </button>
                  </div>
                </div>

                {/* Image Display */}
                <div className="order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none">
                  <TiltCard className="group">
                    <div className="relative aspect-[16/9] rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 backdrop-blur-sm">
                      <img
                        src={VPN_STEPS[currentStep].image}
                        alt={VPN_STEPS[currentStep].title[lang]}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          if (VPN_STEPS[currentStep].fallbackImage && target.src !== VPN_STEPS[currentStep].fallbackImage) {
                            target.src = VPN_STEPS[currentStep].fallbackImage;
                          } else {
                            target.src = `https://placehold.co/800x600/1e1e1e/white?text=${encodeURIComponent(VPN_STEPS[currentStep].title[lang])}`;
                          }
                        }}
                      />
                      {/* Step Number Badge */}
                      <div className={cn(
                        "absolute top-3 md:top-4 w-10 h-10 md:w-12 md:h-12 bg-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl shadow-xl z-20",
                        isRtl ? "right-3 md:right-4" : "left-3 md:left-4"
                      )}>
                        {currentStep + 1}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-8">
                        <div className={cn("flex items-center gap-2 md:gap-3 text-[10px] md:text-xs font-medium text-white/80", isRtl && "flex-row-reverse")}>
                          <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                            <Lock className="w-3 h-3" />
                          </div>
                          {t.secure}
                        </div>
                      </div>
                    </div>
                    {/* Decorative elements - hidden on small mobile */}
                    <div className="hidden sm:block absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/20 blur-3xl rounded-full -z-10" />
                    <div className="hidden sm:block absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 blur-3xl rounded-full -z-10" />
                  </TiltCard>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Thumbnail Strip */}
      <footer className={cn("h-20 md:h-24 border-t border-white/10 bg-black/40 backdrop-blur-md flex items-center px-4 md:px-6 gap-3 md:gap-4 overflow-x-auto no-scrollbar shrink-0", isRtl && "flex-row-reverse")}>
        {VPN_STEPS.map((step, idx) => (
          <button
            key={`thumb-${step.id}`}
            onClick={() => setCurrentStep(idx)}
            className={cn(
              "relative h-10 md:h-14 aspect-video rounded-md md:rounded-lg overflow-hidden shrink-0 transition-all duration-300 border-2",
              currentStep === idx ? "border-indigo-500 scale-105 md:scale-110 z-10 shadow-lg shadow-indigo-500/20" : "border-transparent opacity-40 hover:opacity-100"
            )}
          >
            <img 
              src={step.image} 
              alt={step.title[lang]} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                if (step.fallbackImage && target.src !== step.fallbackImage) {
                  target.src = step.fallbackImage;
                } else {
                  target.src = `https://placehold.co/200x120/1e1e1e/white?text=Step+${idx + 1}`;
                }
              }}
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className={cn("absolute bottom-0.5 text-[7px] md:text-[8px] font-bold text-white/80 bg-black/40 px-1 rounded", isRtl ? "right-0.5" : "left-0.5")}>
              0{idx + 1}
            </div>
          </button>
        ))}
      </footer>
    </div>
  );
}
