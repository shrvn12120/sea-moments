"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ActivityIcon, CaretDownIcon, CompassRoseIcon } from "@phosphor-icons/react";
import { ClockAfternoonIcon } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "./contexts/language-provider";
import Link from "next/link";

export type Lang = {
  en: string
  zh: string
}

export interface Excursion {
  id: string;
  title: Lang;
  tagline: Lang;
  duration: Lang;
  intensity: "Low" | "Medium" | "High";
  bestTime: Lang;
  description: Lang;
  image: string;
}

interface LookbookProps {
  excursions: Excursion[];
  onBookPress?: (excursion: Excursion) => void;
}

export function ExcursionLookbook({ excursions, onBookPress }: LookbookProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
const { locale }  = useLanguage() 
const excursionMatrixHeader = {
  number: "02",
  label: {
    en: "Curated Experiences",
    zh: "精选体验",
  },
  title: {
    en: "The Excursion Matrix.",
    zh: "探索矩阵。",
  },
};

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-24  text-zinc-100">
      <div className="mb-12 space-y-2">
      <span className="text-xs uppercase tracking-widest text-amber-500/80 font-mono">
        {excursionMatrixHeader.number} /{" "}
        {excursionMatrixHeader.label[locale]}
      </span>

      <h2 className="text-4xl md:text-5xl font-serif font-light tracking-tight">
        {excursionMatrixHeader.title[locale]}
      </h2>
    </div>

      <div className="border-t border-zinc-800">
        {excursions.map((item, index) => {
          const isExpanded = expandedId === item.id;
          return (
            <div key={item.id} className="border-b border-zinc-800 logical-row">
              {/* Row Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="w-full flex items-center justify-between py-8 text-left group transition-colors duration-300 hover:text-amber-400"
              >
                <div className="flex items-baseline space-x-6 md:space-x-12">
                  <span className="font-mono text-xs text-zinc-500 group-hover:text-amber-500/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl md:text-3xl font-serif tracking-wide transition-transform duration-300 group-hover:translate-x-2">
                    {item.title[locale]}
                  </h3>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="hidden md:inline text-xs uppercase tracking-wider text-zinc-400 font-mono">
                    {item.tagline[locale]}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <CaretDownIcon className="h-5 w-5 text-zinc-500" />
                  </motion.div>
                </div>
              </button>

              {/* Collapsible Content */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-12 pt-2 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      {/* Image Frame */}
                      <div className="md:col-span-5 aspect-4/3 overflow-hidden rounded bg-zinc-950  relative group">
                        <img
                          src={item.image}
                          alt={item.title[locale]}
                          className="w-full h-full object-cover grayscale opacity-80 contrast-125 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
                        />
                      </div>

                      {/* Details Meta & Copy */}
                      <div className="md:col-span-7 flex flex-col justify-between h-full space-y-6">
                        <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-xl font-light">
                          {item.description[locale]}
                        </p>

                        {/* Minimalist Data Table */}
                        <div className="grid grid-cols-3 gap-4 border-t border-b border-zinc-900 py-4 text-xs font-mono tracking-wider text-zinc-400">
                          <div className="flex items-center space-x-2">
                            <ClockAfternoonIcon className="h-4 w-4 text-amber-500/60" />
                            <span>{item.duration[locale]}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <ActivityIcon className="h-4 w-4 text-amber-500/60" />
                            <span>{item.intensity} Effort</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CompassRoseIcon className="h-4 w-4 text-amber-500/60" />
                            <span>{item.bestTime[locale]}</span>
                          </div>
                        </div>

                        <div>
                          <Button
                            asChild
                            className="rounded-none bg-amber-500 hover:bg-amber-600 text-zinc-950 font-mono tracking-widest text-xs px-6 py-5"
                          >
                            <Link target="_blank" href={"https://wa.me/+9609969893"}>
                             REQUEST ITINERARY
                            </Link>
                           
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}