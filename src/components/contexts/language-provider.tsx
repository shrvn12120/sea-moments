"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

export type LanguageCode = "en" | "zh";

export type Language = {
  code: LanguageCode;
  name: string;
  native: string;
  flag: string;
};

const LANGUAGES: Language[] = [
  { code: "en", name: "English", native: "English", flag: "🇺🇸" },
  { code: "zh", name: "Chinese", native: "中文", flag: "🇨🇳" },
];

type LanguageContextType = {
  locale: LanguageCode;
  setLocale: Dispatch<SetStateAction<LanguageCode>>;
  languages: Language[];
  currentLanguage: Language;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

type Props = {
  children: ReactNode;
  defaultLocale?: LanguageCode;
};

export function LanguageProvider({
  children,
  defaultLocale = "en",
}: Props) {
  const [locale, setLocale] = useState<LanguageCode>(defaultLocale);

  const value = useMemo<LanguageContextType>(() => {
    const currentLanguage =
      LANGUAGES.find((l) => l.code === locale) ?? LANGUAGES[0];

    return {
      locale,
      setLocale,
      languages: LANGUAGES,
      currentLanguage,
    };
  }, [locale]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}