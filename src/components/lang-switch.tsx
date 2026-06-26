"use client";

import { useEffect } from "react";
import { useLanguage } from "./contexts/language-provider";
import { Button } from "./ui/button";

export default function LanguageSwitcher() {
  const { locale, setLocale, languages } = useLanguage();

  // Load from cookie on mount
  useEffect(() => {
    const cookieLocale = document.cookie
      .split("; ")
      .find((row) => row.startsWith("lan="))
      ?.split("=")[1] as "en" | "zh" | undefined;

    if (cookieLocale) {
      setLocale(cookieLocale);
    }
  }, [setLocale]);

  // Save to cookie + update html lang
  useEffect(() => {
    document.cookie = `lan=${locale}; path=/; max-age=31536000`; // 1 year
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="flex flex-wrap gap-2">
      {languages.map((lang) => (
        <Button
          key={lang.code}
          variant={locale !== lang.code? "default": "outline"}
          onClick={() => setLocale(lang.code)}
          className={`rounded-lg border px-3 py-2 transition ${
            locale !== lang.code
              ? "bg-primary text-primary-foreground hover:bg-accent hover:text-black"
              : "bg-primary/10 hover:bg-primary/10 hover:text-white text-white"
          }`}
        >
          {lang.flag} {lang.native}
        </Button>
      ))}
    </div>
  );
}