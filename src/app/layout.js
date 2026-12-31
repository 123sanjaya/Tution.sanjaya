import { Inter, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";

const inter = Inter({ subsets: ["latin"] });
const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  metadataBase: new URL("http://165.22.217.110"),
  title: `${siteConfig.academyName} | ${siteConfig.teacher.fullTitle}`,
  description: siteConfig.teacher.bio,
  openGraph: {
    title: `${siteConfig.academyName} — ${siteConfig.teacher.name}`,
    description: siteConfig.tagline,
    url: "/sanjaya/",
    siteName: siteConfig.academyName,
    images: [
      {
        url: "/sanjaya/images/teacher.jpg",
        width: 800,
        height: 1000,
        alt: siteConfig.teacher.fullTitle,
      },
    ],
    locale: "si_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.academyName} — ${siteConfig.teacher.name}`,
    description: siteConfig.tagline,
    images: ["/sanjaya/images/teacher.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="si" className="scroll-smooth">
      <body
        className={`${inter.className} ${notoSinhala.className} bg-[#0B0F19] text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
