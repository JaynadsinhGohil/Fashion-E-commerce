import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/store-provider";
import { AnnouncementBar } from "@/components/navigation/announcement-bar";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteFooter } from "@/components/navigation/site-footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { QuickViewDialog } from "@/components/products/quick-view-dialog";
import { SearchOverlay } from "@/components/navigation/search-overlay";
import { AtelierEntranceVeil } from "@/components/animations/reveal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F5" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0D0C" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://maisonelera.example"),
  title: {
    default: "MAISON ÉLÉRA — The Art of Elegance",
    template: "%s | MAISON ÉLÉRA",
  },
  description:
    "Discover MAISON ÉLÉRA: a contemporary luxury fashion house offering architectural outerwear, Italian tailoring, mulberry silk, and handcrafted calfskin leather goods.",
  openGraph: {
    title: "MAISON ÉLÉRA — The Art of Elegance",
    description:
      "Discover a considered collection of contemporary essentials and timeless silhouettes.",
    type: "website",
    locale: "en_US",
    siteName: "MAISON ÉLÉRA",
    images: [
      {
        url: "/images/hero-campaign.jpg",
        width: 1408,
        height: 768,
        alt: "MAISON ÉLÉRA Autumn / Winter Campaign",
      },
    ],
  },
};

const THEME_INIT_SCRIPT = `
  try {
    if (localStorage.getItem("maison_elera_theme_v1") === "dark") {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ivory text-obsidian">
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <StoreProvider>
          <AtelierEntranceVeil />
          <AnnouncementBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <QuickViewDialog />
          <SearchOverlay />
        </StoreProvider>
      </body>
    </html>
  );
}
