import type { Metadata, Viewport } from "next";
import { Outfit, Dancing_Script, Noto_Sans_Ethiopic } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const notoEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-noto-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Liyu Outfit | Authentic Habesha Dresses",
  description:
    "Liyu Outfit — authentic, hand-finished Habesha dresses and outfits for men, women and kids.",
};

export const viewport: Viewport = {
  themeColor: "#3f5d60",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dancingScript.variable} ${notoEthiopic.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-cream text-teal-900"
        suppressHydrationWarning
      >
        <LanguageProvider>
          {children}
          <Toaster richColors position="top-center" />
        </LanguageProvider>
      </body>
    </html>
  );
}
