import type { Metadata } from "next";
import { Geist, Geist_Mono, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { GlobalFooter } from "@/components/global-footer";
import { LanguageProvider } from "@/components/contexts/language-provider";
import { cookies } from "next/headers";
 
const playfairDisplayHeading = Playfair_Display({subsets:['latin'],variable:'--font-heading'});

const dmSans = DM_Sans({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WELCOME | SEA MOMENTS",
  description: "Sea Moments is a premium marine outfitter specializing in highly curated, low-impact ocean expeditions. From encounters with pelagic giants and vibrant inner-reef safaris to traditional fishing and isolated sandbank escapes, we turn raw ocean crossings into unforgettable personal moments.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const storeCookies = await cookies()
  const lan = storeCookies.get("lan")?.value as "en"| "zh"
  return (
    <html
      lang={lan || "en"}
      className={cn("h-full bg-gray-950 ", "antialiased", geistSans.variable, geistMono.variable, "font-sans", dmSans.variable, playfairDisplayHeading.variable)}
    >
       <head>
       <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-full flex flex-col ">
         <LanguageProvider defaultLocale={lan || "en"}>
          {children}
          <GlobalFooter />
          </LanguageProvider>

 
  
        </body>
    </html>
  );
}
