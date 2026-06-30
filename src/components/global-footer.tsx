"use client";

import { AnchorIcon, ArrowUpIcon, MailboxIcon, MapPinAreaIcon, PhoneCallIcon, TiktokLogoIcon } from "@phosphor-icons/react";
import React, { useEffect, useState } from "react";
import { useLanguage } from "./contexts/language-provider";
import Link from "next/link";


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


  contact: {
    title: {
      en: "Communications Desk",
      zh: "联络中心",
    },
    email: "seamoments@outlook.com",
    phone: ["+86 159 0879 7900", "+960 7887099"],
    location: {
      en: "Maldives",
      zh: "马尔代夫",
    },
    social:[
      {
        name: {
          en: "Follow us on Douyin",
          zh: "关注我们的抖音账号",
        },
        link:"https://www.douyin.com/video/7631920664156568177",
        icon: <TiktokLogoIcon />
      }
    ]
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

          

          {/* Contact */}
          <div className="md:col-span-4 space-y-4 font-mono text-xs tracking-widest text-zinc-400">
            <div className="text-zinc-600 text-[10px] uppercase font-bold pb-1">
              {footerContent.contact.title[locale]}
            </div>

            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${footerContent.contact.email}`}
                  className="hover:text-amber-400 flex gap-x-2"
                >
                  <MailboxIcon /> {footerContent.contact.email}
                </a>
              </li>

             

              {footerContent.contact.phone.map((p, i)=>(
                 <li key={i}>
                <a
                  href={`tel:${p}`}
                  className="hover:text-amber-400 flex gap-x-2"
                >
                 <PhoneCallIcon /> {p}
                  
                </a>
              </li>
              ))}

              {
                footerContent.contact.social.map((soc, i)=>(
                   <li key={i}>
                <Link
                target="_blank"
                  href={soc.link}
                  className="hover:text-amber-400 flex gap-x-2"
                >
                 {soc.icon} {soc.name[locale]}
                  
                </Link>
                </li>
                ))
              }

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

            
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-amber-400 transition-colors"
          >
            {footerContent.footerMeta.footerBottom.surfaceReturn[locale]}
          </button>
        </div>
      </div>
    </footer>
  );
}