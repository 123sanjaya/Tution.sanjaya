import { MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/config";

export default function FloatingWhatsApp() {
  const inquiryUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.teacher.name}, I have an inquiry regarding your O/L & A/L classes.`
  );

  return (
    <a
      href={inquiryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3.5 text-sm font-bold text-slate-950 shadow-2xl shadow-emerald-500/30 transition-all hover:scale-105 hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
