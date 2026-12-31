import { GraduationCap, Mail, MapPin, Phone, Play, Send, Share2 } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#070A12] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-bold text-white">
                  {siteConfig.academyName}
                </p>
                <p className="text-xs text-amber-400">{siteConfig.teacher.name}</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {siteConfig.teacher.bio}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400" />
                <span>{siteConfig.displayPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-amber-400" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400" />
                <span>{siteConfig.locationSummary}</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Follow &amp; Student Channels
            </h3>
            <p className="mt-4 text-xs text-slate-400">
              Join our channels for free past-paper discussions, seminar
              alerts, and formula PDFs.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={siteConfig.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/50 hover:text-amber-400"
              >
                <Play className="h-4 w-4 text-red-400" />
                YouTube
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/50 hover:text-amber-400"
              >
                <Share2 className="h-4 w-4 text-blue-400" />
                Facebook
              </a>
              <a
                href={siteConfig.socialLinks.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#111827] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-amber-500/50 hover:text-amber-400"
              >
                <Send className="h-4 w-4 text-sky-400" />
                Telegram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 text-center text-xs text-slate-500">
          &copy; {currentYear} {siteConfig.academyName} ({siteConfig.teacher.name}). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
