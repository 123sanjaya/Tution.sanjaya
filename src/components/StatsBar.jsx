import { Award, Globe, TrendingUp, Trophy } from "lucide-react";
import { siteConfig } from "@/data/config";

const iconMap = {
  Award,
  TrendingUp,
  Trophy,
  Globe,
};

export default function StatsBar() {
  return (
    <section
      aria-label="Key achievements"
      className="relative -mt-6 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.stats.map((stat) => {
          const IconComponent = iconMap[stat.icon] || Award;
          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-800 bg-[#111827]/95 p-5 shadow-xl transition-all hover:border-amber-500/50 hover:-translate-y-0.5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
                  <IconComponent className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-white leading-snug">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.detail}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
