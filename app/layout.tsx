import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider }  from "@/components/ThemeProvider";
import SmoothScroll        from "@/components/SmoothScroll";
import Preloader           from "@/components/Preloader";
import Navbar              from "@/components/Navbar";
import Footer              from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dm = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ferdi Mujiburrohman | Business meets Technology",
  description: "Dual-degree student pursuing Business Administration & Electrical Engineering. Portfolio showcasing projects in AI, IoT, and Business Operations.",
  // Opsional: Tambahkan ini agar saat link dibagikan di WA/LinkedIn muncul gambar yang rapi
  openGraph: {
    title: "Ferdi Mujiburrohman | Portfolio",
    description: "Business meets Technology. View my professional journey, projects, and credentials.",
    url: "https://ferdimujiburrohman.vercel.app", // Nanti disesuaikan dengan domain asli Anda
    siteName: "Ferdi Mujiburrohman",
    images: [
      {
        url: "/profil.jpeg", // Akan menggunakan foto profil Anda sebagai thumbnail saat link di-share
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Ferdi Mujiburrohman | Portfolio" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          // Google Analytics — replace GA_MEASUREMENT_ID
          // window.dataLayer = window.dataLayer || [];
          // function gtag(){dataLayer.push(arguments);}
          // gtag('js', new Date());
          // gtag('config', 'GA_MEASUREMENT_ID');
        `}} />
      </head>
      <body className={`${cormorant.variable} ${dm.variable} font-dm grain`} suppressHydrationWarning>
        <ThemeProvider>
          <SmoothScroll>
            <Preloader />
            <Navbar />
            <main className="relative z-10 min-h-screen">{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
