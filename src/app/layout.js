import { Inter, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";

const inter = Inter({ subsets: ["latin"] });
const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: `${siteConfig.academyName} | ${siteConfig.teacher.fullTitle}`,
  description: siteConfig.teacher.bio,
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
