import { Clock, ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="border-t border-slate-800/70 bg-[#0B0F19] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Location &amp; Directions
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {siteConfig.location.title}
            </h2>

            <div className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-[#111827] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-base font-bold text-white">
                    {siteConfig.location.hallName}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    {siteConfig.location.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-slate-800 pt-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <p className="text-sm text-slate-300">
                  {siteConfig.location.hours}
                </p>
              </div>

              <a
                href={siteConfig.location.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-400 transition-all hover:bg-amber-500 hover:text-slate-950"
              >
                <MapPin className="h-4 w-4" />
                Google Maps හි බලන්න
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-xl">
              <iframe
                title={siteConfig.location.hallName}
                src={siteConfig.location.embedUrl}
                className="h-72 w-full sm:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
