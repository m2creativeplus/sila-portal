"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Globe, Anchor, Plane } from "lucide-react";
import { StatsCounter } from "./stats-counter";

const slides = [
  {
    id: 1,
    title: "Africa's Gateway to Global Trade",
    subtitle: "The geographic center connecting 1.4 billion people across the Red Sea and Indian Ocean.",
    image: "/images/berbera_mega_port.jpg",
    icon: Anchor,
  },
  {
    id: 2,
    title: "100% Foreign Ownership",
    subtitle: "Somaliland's Special Economic Zones offer 50-year tax holidays and digital dispute resolution.",
    image: "/images/somaliland_financial_district.jpg",
    icon: Globe,
  },
  {
    id: 3,
    title: "The Aviation Superhub",
    subtitle: "Reaching 3 billion people in under 5 hours. The future Emirates of Africa.",
    image: "/images/africa_aviation_superhub.jpg",
    icon: Plane,
  },
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[90vh] w-full overflow-hidden bg-black">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[current].image}
            alt={slides[current].title}
            fill
            className="object-cover opacity-60"
            priority
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end pb-24 px-8 md:px-16 lg:px-24">
        <div className="max-w-4xl">
          <motion.div
            key={`title-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2 bg-[#006B3C]/20 rounded-full backdrop-blur-md border border-[#006B3C]/30">
                {(() => {
                  const Icon = slides[current].icon;
                  return <Icon className="w-5 h-5 text-[#C9A84C]" />;
                })()}
              </span>
              <span className="text-[#C9A84C] font-semibold tracking-widest uppercase text-sm">
                Somaliland Investment Authority
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-white mb-6 leading-tight">
              {slides[current].title}
            </h1>
            <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl font-light">
              {slides[current].subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button className="px-8 py-4 bg-[#006B3C] hover:bg-[#00522e] text-white rounded-lg font-medium transition-all flex items-center gap-2 group">
              Invest Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-lg backdrop-blur-md border border-white/20 font-medium transition-all">
              Download Vision 2050
            </button>
          </motion.div>
        </div>
      </div>

      {/* Glassmorphic Stats Overlay */}
      <div className="absolute bottom-0 w-full bg-white/5 backdrop-blur-xl border-t border-white/10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-8 py-6 grid grid-cols-4 gap-8">
          <div>
            <div className="text-sm text-gray-400 mb-1">Berbera Port Capacity</div>
            <div className="text-2xl font-cinzel font-bold text-[#C9A84C] flex items-center gap-1">
              <StatsCounter value={2} /> Million TEUs
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Global Trade Passage</div>
            <div className="text-2xl font-cinzel font-bold text-[#C9A84C] flex items-center gap-1">
              <StatsCounter value={12} />%
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">AfCFTA Market Access</div>
            <div className="text-2xl font-cinzel font-bold text-[#C9A84C] flex items-center gap-1">
              <StatsCounter value={1.4} decimals={1} /> Billion
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 mb-1">Corporate Tax</div>
            <div className="text-2xl font-cinzel font-bold text-[#C9A84C] flex items-center gap-1">
              <StatsCounter value={0} />%
            </div>
          </div>
        </div>
      </div>
      
      {/* Slide Indicators */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-1 transition-all duration-300 rounded-full ${
              idx === current ? "h-12 bg-[#C9A84C]" : "h-4 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
