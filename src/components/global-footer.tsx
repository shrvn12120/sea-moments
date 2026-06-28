"use client";

import { AnchorIcon, ArrowUpIcon, MailboxIcon, MapPinAreaIcon, PhoneCallIcon } from "@phosphor-icons/react";
import React, { useEffect, useState } from "react";
import { useLanguage } from "./contexts/language-provider";


export function GlobalFooter() {
  const [currentTime, setCurrentTime] = useState("");
const { locale }  = useLanguage() 


const footerContent = {
  brand: {
    name: "Sea Moments",
    description: {
      en: "Curating intentional, low-impact marine expeditions. Leaving the commercial mass-market catalog layouts behind.",
      zh: "策划有意义的低影响海洋体验，摒弃传统商业化旅游模式。",
    },
    regNo: "REG NO: C1520/2026",
  },

  links: {
    title: {
      en: "Manifest Links",
      zh: "导航链接",
    },
    items: [
      {
        label: {
          en: "001 / The Matrix",
          zh: "001 / 探索矩阵",
        },
        href: "#experiences-section",
      },
      {
        label: {
          en: "02 / Expeditions Map",
          zh: "02 / 行程地图",
        },
        disabled: true,
      },
      {
        label: {
          en: "03 / Media Archive",
          zh: "03 / 媒体档案",
        },
        disabled: true,
      },
    ],
  },

  contact: {
    title: {
      en: "Communications Desk",
      zh: "联络中心",
    },
    email: "seamoments@outlook.com",
    phone: "+86 159 0879 7900",
    location: {
      en: "Maldives",
      zh: "马尔代夫",
    },
  },

  footerMeta: {
    company: "SEA MOMENTS PVT LTD.",
    rights: {
      en: "ALL RIGHTS RESERVED.",
      zh: "版权所有。",
    },
  footerBottom: {
    surfaceReturn: {
      en: "Return To Surface",
      zh: "返回水面"
    },
    time: {
      en: "MALDIVES LOCAL TIME",
      zh: "马尔代夫当地时间"
    }

  }
  },
};
  // Keep local Maldivian time current
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Indian/Maldives",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setCurrentTime(new Date().toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-gray-950 text-zinc-100 border-t border-zinc-900 pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <div className="font-serif tracking-widest text-lg uppercase">
              {footerContent.brand.name}
            </div>

            <p className="text-sm text-zinc-500 font-light max-w-sm leading-relaxed tracking-wide">
              {footerContent.brand.description[locale]}
            </p>

            <div className="font-mono text-[10px] text-zinc-600 tracking-widest uppercase">
              {footerContent.brand.regNo}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 space-y-4 font-mono text-xs tracking-widest text-zinc-400">
            <div className="text-zinc-600 text-[10px] uppercase font-bold pb-1">
              {footerContent.links.title[locale]}
            </div>

            <ul className="space-y-3">
              {footerContent.links.items.map((item, i) => (
                <li key={i}>
                  {item.disabled ? (
                    <span className="opacity-30 cursor-not-allowed">
                      {item.label[locale]}
                    </span>
                  ) : (
                    <a
                      href={item.href}
                      className="hover:text-amber-400 transition-colors"
                    >
                      {item.label[locale]}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 space-y-4 font-mono text-xs tracking-widest text-zinc-400">
            <div className="text-zinc-600 text-[10px] uppercase font-bold pb-1">
              {footerContent.contact.title[locale]}
            </div>

            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${footerContent.contact.email}`}
                  className="hover:text-amber-400"
                >
                  {footerContent.contact.email}
                </a>
              </li>

              <li>
                <a
                  href={`tel:${footerContent.contact.phone}`}
                  className="hover:text-amber-400"
                >
                  {footerContent.contact.phone}
                </a>
              </li>

              <li className="text-zinc-500">
                {footerContent.contact.location[locale]}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-900/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-[10px] tracking-widest text-zinc-500">

          <div className="flex flex-wrap justify-center sm:justify-start gap-6">
            <span>
              © {new Date().getFullYear()} {footerContent.footerMeta.company}
            </span>

            <span>{footerContent.footerMeta.rights[locale]}</span>

            <span className="text-zinc-400">
             {footerContent.footerMeta.footerBottom.time[locale]} — {currentTime || "00:00"} GMT+5
            </span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-amber-400 transition-colors"
          >
            {footerContent.footerMeta.footerBottom.surfaceReturn[locale]}
          </button>
        </div>
      </div>
    </footer>
  );
}