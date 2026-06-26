"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { ExcursionLookbook, Excursion } from "@/components/excursion-lookbook";
import { BookingDrawer } from "@/components/booking-drawer";
import { AnchorIcon, ArrowDownIcon, CompassIcon, MapPinAreaIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { CorePillars } from "@/components/core-pillars";
import LanguageSwitcher from "@/components/lang-switch";
import { useLanguage } from "@/components/contexts/language-provider";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

// Purely typed premium mock dataset matching your local atoll specifications


export default function ExcursionHub() {
  const { locale }  = useLanguage() 
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSelection, setActiveSelection] = useState<Excursion | null>(null);

  const handleBookingTrigger = (excursion: Excursion) => {
    setActiveSelection(excursion);
    setDrawerOpen(true);
  };

  const scrollToExperiences = () => {
    const element = document.getElementById("experiences-section");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const sampleExcursions: Excursion[] = [
  {
  id: "manta-trip",
  title: {
    en: "Manta Trip",
    zh: "蝠鲼之旅",
  },
  tagline: {
    en: "Meet graceful manta rays in the open ocean.",
    zh: "在辽阔海洋中邂逅优雅的蝠鲼。",
  },
  duration: {
    en: "3–4 Hours",
    zh: "3–4小时",
  },
  intensity: "Medium",
  bestTime: {
    en: "May – November",
    zh: "5月至11月",
  },
  description: {
    en: "Visit known manta ray cleaning stations and snorkeling spots where these magnificent creatures can often be observed gliding effortlessly through the water.",
    zh: "前往著名的蝠鲼清洁站和浮潜地点，欣赏这些壮丽生物优雅地在海中滑翔。",
  },
  image: "/excursions/manta-trip.jpg",
},
{
  id: "coral-garden-turtle-trip",
  title: {
    en: "Coral Garden & Turtle Trip",
    zh: "珊瑚花园与海龟之旅",
  },
  tagline: {
    en: "Discover vibrant reefs and swim with sea turtles.",
    zh: "探索缤纷珊瑚礁，与海龟共游。",
  },
  duration: {
    en: "3–4 Hours",
    zh: "3–4小时",
  },
  intensity: "Low",
  bestTime: {
    en: "Year-round",
    zh: "全年",
  },
  description: {
    en: "Explore colorful coral gardens teeming with marine life and visit turtle hotspots where green and hawksbill turtles are frequently sighted.",
    zh: "探索充满海洋生物的彩色珊瑚花园，并前往经常可以看到绿海龟和玳瑁海龟的热门地点。",
  },
  image: "/excursions/turtle.png",
},
{
  id: "lost-island-bbq",
  title: {
    en: "Lost Island BBQ",
    zh: "无人岛烧烤之旅",
  },
  tagline: {
    en: "Escape to a secluded sandbank for a private barbecue.",
    zh: "前往宁静沙洲，享受私人烧烤体验。",
  },
  duration: {
    en: "Half Day",
    zh: "半天",
  },
  intensity: "Low",
  bestTime: {
    en: "Year-round",
    zh: "全年",
  },
  description: {
    en: "Relax on a pristine sandbank or uninhabited island while enjoying a freshly prepared barbecue, swimming, sunbathing, and unforgettable ocean views.",
    zh: "在洁白沙洲或无人岛放松身心，享受现烤烧烤、游泳、日光浴以及令人难忘的海景。",
  },
  image: "/excursions/bbq.jpg",
},
{
  id: "dolphin-safari",
  title: {
    en: "Dolphin Safari",
    zh: "海豚观赏之旅",
  },
  tagline: {
    en: "Watch playful dolphins in the wild.",
    zh: "观赏野生海豚嬉戏。",
  },
  duration: {
    en: "2–3 Hours",
    zh: "2–3小时",
  },
  intensity: "Low",
  bestTime: {
    en: "Late Afternoon",
    zh: "傍晚",
  },
  description: {
    en: "Cruise through dolphin-rich waters and witness pods of spinner and bottlenose dolphins leaping and playing around the boat.",
    zh: "航行于海豚栖息海域，欣赏飞旋海豚和宽吻海豚在船边跳跃嬉戏。",
  },
  image: "/excursions/dolphin-safari.jpg",
},
{
  id: "sunset-fishing",
  title: {
    en: "Sunset Fishing",
    zh: "日落垂钓",
  },
  tagline: {
    en: "Traditional Maldivian fishing at golden hour.",
    zh: "体验马尔代夫传统日落垂钓。",
  },
  duration: {
    en: "3–4 Hours",
    zh: "3–4小时",
  },
  intensity: "Low",
  bestTime: {
    en: "Sunset",
    zh: "日落时分",
  },
  description: {
    en: "Enjoy a relaxing evening on the ocean while hand-line fishing in traditional Maldivian style, surrounded by breathtaking sunset views.",
    zh: "在壮丽日落美景中体验传统马尔代夫手线钓鱼，享受轻松惬意的海上时光。",
  },
  image: "/excursions/sunset-fishing.jpg",
},
{
  id: "mix-jigging",
  title: {
    en: "Mix Jigging",
    zh: "综合铁板钓鱼",
  },
  tagline: {
    en: "Target a variety of game fish with modern techniques.",
    zh: "使用现代技巧挑战多种大型鱼类。",
  },
  duration: {
    en: "4–6 Hours",
    zh: "4–6小时",
  },
  intensity: "High",
  bestTime: {
    en: "Early Morning",
    zh: "清晨",
  },
  description: {
    en: "Perfect for fishing enthusiasts, this trip combines different jigging techniques to target tuna, trevally, snapper, and other prized species.",
    zh: "非常适合钓鱼爱好者，结合多种铁板钓技巧，目标包括金枪鱼、鲹鱼、笛鲷等珍贵鱼种。",
  },
  image: "/excursions/mix-jigging.jpg",
},
{
  id: "lobster-hunting",
  title: {
    en: "Lobster Hunting",
    zh: "龙虾捕猎之旅",
  },
  tagline: {
    en: "Experience a unique nighttime ocean adventure.",
    zh: "体验独特的夜间海洋探险。",
  },
  duration: {
    en: "2–3 Hours",
    zh: "2–3小时",
  },
  intensity: "Medium",
  bestTime: {
    en: "Night",
    zh: "夜间",
  },
  description: {
    en: "Join experienced guides on a night excursion to search for lobsters around reefs and rocky formations while learning traditional local techniques.",
    zh: "跟随经验丰富的向导夜间探索礁石海域，寻找龙虾并学习当地传统捕捞技巧。",
  },
  image: "/excursions/lobster-hunting.jpeg",
},
{
  id: "whale-shark-trip",
  title: {
    en: "Whale Shark Trip",
    zh: "鲸鲨之旅",
  },
  tagline: {
    en: "Snorkel with the gentle giants of the ocean.",
    zh: "与海洋温柔巨人——鲸鲨一起浮潜。",
  },
  duration: {
    en: "Full Day",
    zh: "全天",
  },
  intensity: "Medium",
  bestTime: {
    en: "Year-round",
    zh: "全年",
  },
  description: {
    en: "Travel to whale shark hotspots for a chance to swim alongside the world's largest fish in a safe and responsible wildlife encounter.",
    zh: "前往鲸鲨热点区域，有机会安全且负责任地与世界上最大的鱼类一同畅游。",
  },
  image: "/excursions/whale-shark-trip.jpeg",
}
  ];

  const heroContent = {
  location: {
    en: "Kaaf Atoll • Maldives",
    zh: "卡夫环礁 • 马尔代夫",
  },

  title: {
    line1: {
      en: "experience the",
      zh: "体验",
    },
    highlight: {
      en: "EXTRAORDINARY.",
      zh: "非凡体验。",
    },
  },

  description: {
    en: "Curated marine adventures and deep connection points. Leave the commercial catalog layouts behind.",
    zh: "精心策划的海洋探险与深度体验，摆脱传统商业化旅游模式。",
  },
  footer: {
    dive: {
      en: "Scroll to Emerge",
      zh: "滚动以显现"
    },
    time: {
      en: "MALDIVES LOCAL TIME",
      zh: "马尔代夫当地时间"
    }
  }
};

  const seaMomentsIntro = {
  title: {
    en: "Welcome to Sea Moments Excursion Center.",
    zh: "欢迎来到 Sea Moments 旅游中心。",
  },
  subtitle: {
    en: "01 / THE PHILOSOPHY OF SEA MOMENTS",
    zh: "01 / SEA MOMENTS 的理念",
  },
  paragraphs: {
    en: [
      "We do not offer generic tours; we curate deep oceanic connections. Sea Moments was founded on a simple realization: the most profound travel experiences happen when you stop observing the ocean and start truly experiencing it.",
      "We believe the sea shouldn't be witnessed from a crowded deck or booked out of a mass-market brochure. By stripping away the noise of commercial tourism, we design intimate, small-scale expeditions that respect the delicate rhythms of the marine ecosystem. Whether it is a quiet sunrise drift or an adrenaline-filled blue water encounter, every voyage we launch is anchored in deep respect for the environment, local heritage, and the raw magic of the moment.",
    ],
    zh: [
      "我们不提供普通的旅游行程，而是打造深度的海洋体验。Sea Moments 的创立源于一个简单的理念：最深刻的旅行体验发生在你不再只是观看海洋，而是真正融入其中的时候。",
      "我们相信，大海不应该在拥挤的甲板上被匆匆观赏，也不应来自大众化的旅游手册。通过去除商业旅游的喧嚣，我们设计小规模、私密的航程，尊重海洋生态的自然节奏。无论是宁静的日出漂流，还是充满激情的深海邂逅，每一次航行都建立在对环境、本地文化与瞬间之美的深刻尊重之上。",
    ],
  },
};




  return (
    // bg-zinc-950  text-zinc-100 selection:bg-amber-500 selection:text-zinc-950 overflow-x-hidden
    <main className="min-h-screen bg-gray-950">
      
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="relative w-full h-screen flex flex-col justify-between items-center px-6 py-8 overflow-hidden">
        
        {/* Cinematic Background Layer */}
        {/* bg-black */}
        <div className="absolute inset-0 z-0 ">
      {/* Editorial Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-zinc-950/40 via-zinc-950/20 to-zinc-950 z-10" />
      
      {/* Optimized Next.js Image Component */}
      <div className="w-full h-full relative opacity-60 scale-105 animate-[pulse_8s_infinite_alternate]">
        <Image
          src="/hero.png"
          alt="Cinematic Oceanic Aerial near Maldivian reef"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          placeholder="blur"
          // If you have a local blurDataURL or static import, add it here for seamless loading
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPj/HwADBgH+53vO1gAAAABJRU5ErkJggg=="
        />


      </div>
    </div>

        {/* Floating Minimal Header Navbar */}
        <header className="w-full max-w-7xl mx-auto flex items-center justify-between z-20 mix-blend- ">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <img src="/logo.png" className="w-14 h-14"/>
          </div>
          <LanguageSwitcher />
        </header>

        {/* Centerpiece Hero Statement */}
        <div className="w-full max-w-4xl mx-auto text-center z-20 my-auto space-y-6">

      {/* Location */}
      <div className="flex items-center justify-center space-x-2 text-amber-500/90 font-mono text-xs uppercase tracking-widest">
        <CompassIcon className="h-4 w-4 animate-spin-slow" />
        <span>{heroContent.location[locale]}</span>
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif font-light tracking-tight text-zinc-100 leading-[1.1] uppercase">
        {heroContent.title.line1[locale]} <br />
        <span className="italic font-normal text-zinc-400">
          {heroContent.title.highlight[locale]}
        </span>
      </h1>

      {/* Description */}
      <p className="max-w-md mx-auto text-sm md:text-base font-light text-zinc-400 tracking-wide leading-relaxed">
        {heroContent.description[locale]}
      </p>
    </div>

        {/* Footer/Scroll Indicator Frame */}
        <footer className="w-full max-w-7xl mx-auto flex items-end justify-between z-20 text-xs font-mono tracking-widest text-zinc-500">
          <div className="hidden sm:flex items-center space-x-2">
            <MapPinAreaIcon className="h-3.w-3 text-amber-500/80" />
            <span>5.1943° N, 73.1355° E</span>
          </div>
          <button 
            onClick={scrollToExperiences}
            className="flex flex-col items-center mx-auto sm:mx-0 space-y-2 text-zinc-400 hover:text-amber-400 transition-colors duration-300 group"
          >
            <span className="text-[10px] uppercase tracking-widest">{heroContent.footer.dive[locale]}</span>
            <ArrowDownIcon className="h-4 w-4 animate-bounce group-hover:translate-y-1 transition-transform" />
          </button>
          <div className="hidden sm:block">
            <span>{heroContent.footer.time[locale]} — {new Date().toLocaleString("en-US", {
        timeZone: "Indian/Maldives",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })}</span>
          </div>
        </footer>

      </section>

      

 <div className="w-full h-fit flex items-center flex-col py-10 md:py-20 px-4">
      <h2 className="text-amber-500/80 text-4xl md:text-5xl md:text-center font-serif font-light tracking-tight uppercase">
        {seaMomentsIntro.title[locale]}
      </h2>

      <span className="w-full max-w-5xl mx-auto py-24 text-zinc-100">
        <div className="mb-12 space-y-2">
          <span className="text-xs uppercase tracking-widest text-amber-500/80 font-mono">
            {seaMomentsIntro.subtitle[locale]}
          </span>

          {seaMomentsIntro.paragraphs[locale].map((p, i) => (
            <p
              key={i}
              className="max-w-md md:max-w-5xl mx-auto text-sm md:text-base font-light text-zinc-400 tracking-wide leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>
      </span>
    </div>

      {/* 2. THE EXCURSION MATRIX LOOKBOOK SECTION */}
      <section id="experiences-section">
        <ExcursionLookbook 
          excursions={sampleExcursions} 
          onBookPress={handleBookingTrigger}
        />
      </section>

      {/* 3. GLOBAL RESERVATION SIDE DRAWER SHADCN SHEET */}
      {/* <BookingDrawer 
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedExcursion={activeSelection}
      /> */}

    </main>
  );
}