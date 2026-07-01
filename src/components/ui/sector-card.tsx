"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface SectorCardProps {
  title: string;
  description: string;
  bgClass: string; // e.g., 'bg-blue-900', or an image class if using globals.css
}

export function SectorCard({ title, description, bgClass }: SectorCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`relative flex-shrink-0 w-[320px] md:w-[400px] h-[450px] rounded-2xl overflow-hidden group cursor-pointer bg-cover bg-center ${bgClass}`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:via-black/20 transition-colors duration-500" />
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-3 group-hover:-translate-y-2 transition-transform duration-300">
          {title}
        </h3>
        <p className="text-gray-200 text-sm md:text-base opacity-0 h-0 group-hover:h-auto group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300 line-clamp-3">
          {description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm font-semibold uppercase tracking-wider">Explore Sector</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}
