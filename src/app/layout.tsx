import type { Metadata, Viewport } from "next";
import { Outfit, Dancing_Script, Noto_Sans_Ethiopic } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import {
  CONTACT_PHONE,
  INSTAGRAM_URL,
  LOCATION_TEXT,
  SITE_URL,
  TELEGRAM_CHANNEL,
  TIKTOK_URL,
} from "@/lib/constants";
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

const TITLE =
  "Liyu Outfit | Authentic Habesha Kemis & Ethiopian Traditional Dress";
const DESCRIPTION =
  "Shop authentic, hand-finished Habesha kemis and traditional Ethiopian dresses and outfits for women, men, kids, couples and weddings. Handcrafted in Addis Ababa — order on Telegram or visit us at 4 Kilo.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Liyu Outfit",
  },
  description: DESCRIPTION,
  keywords: [
    "Habesha kemis",
    "Habesha dress",
    "Habesha outfit",
    "Ethiopian traditional dress",
    "Ethiopian cultural dress",
    "Liyu Outfit",
    "habesha clothing Addis Ababa",
    "Ethiopian wedding dress",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Liyu Outfit",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Liyu Outfit — authentic Habesha dresses and traditional Ethiopian outfits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#3f5d60",
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: "Liyu Outfit",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-full.png`,
  image: `${SITE_URL}/images/og-image.jpg`,
  description: DESCRIPTION,
  telephone: CONTACT_PHONE,
  priceRange: "ETB",
  address: {
    "@type": "PostalAddress",
    streetAddress: LOCATION_TEXT,
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  sameAs: [TELEGRAM_CHANNEL, TIKTOK_URL, INSTAGRAM_URL],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <LanguageProvider>
          {children}
          <Toaster richColors position="top-center" />
        </LanguageProvider>
      </body>
    </html>
  );
}
