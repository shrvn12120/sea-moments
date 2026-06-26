"use client";

import React from "react";
import { motion } from "framer-motion";
import { EyesIcon, ShieldWarningIcon, WavesIcon } from "@phosphor-icons/react";

const pillars = [
  {
    id: "01",
    title: "Intentional Guiding",
    icon: WavesIcon,
    description:
      "Our expeditions are led by seasoned ocean mariners and marine guides who understand water column dynamics, reef topography, and wildlife behavior inside out. We don’t just take you to a spot; we read the currents and conditions to reveal the ocean at its absolute best.",
  },
  {
    id: "02",
    title: "Low-Impact Footprint",
    icon: ShieldWarningIcon,
    description:
      "The longevity of our reefs and marine life is our highest priority. Sea Moments operates under strict eco-conscious protocols—enforcing zero-trace sandbank visits, responsible wildlife interaction distances, and low-impact navigation to preserve these pristine ecosystems for generations to come.",
  },
  {
    id: "03",
    title: "Private Cadence",
    icon: EyesIcon,
    description:
      "True adventure requires space and stillness. We intentionally keep our excursion groups small and unhurried. This ensures your time in the water with pelagic marine life, or your sunset on a remote sandbar, feels entirely personal, exclusive, and profound.",
  },
];

export function CorePillars() {
  return (
    <section className="w-full  text-zinc-100 py-32  border-b border-zinc-900">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* Section Header */}
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest text-amber-500/80 font-mono">
           Our Manifesto / Foundations
          </span>
          <h2 className="text-3xl  md:text-5xl font-serif font-light tracking-tight leading-tight">
            How we redefine ocean expeditions.
          </h2>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 pt-4">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col space-y-6 group"
              >
                {/* Structural Identifier Row */}
                <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                  <span className="font-mono text-xs text-zinc-600 group-hover:text-amber-500/70 transition-colors duration-300">
                    {pillar.id}
                  </span>
                  <Icon className="h-4 w-4 text-zinc-700 group-hover:text-amber-500/50 transition-colors duration-500" />
                </div>

                {/* Text Content Block */}
                <div className="space-y-3">
                  <h3 className="text-xl font-serif font-normal tracking-wide text-zinc-200 group-hover:text-amber-400 transition-colors duration-300">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed tracking-wide pt-1">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}