import Image from "next/image";
import { ArrowRight, Calendar, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function Hero() {

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-[#0B0F19] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              {siteConfig.hero.badge}
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-4 text-sm font-semibold text-amber-400 sm:text-base">
              {siteConfig.teacher.fullTitle}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>

            {/* Key highlights */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              {siteConfig.hero.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-400" />
                  {item}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#timetable"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 hover:-translate-y-0.5 sm:text-base"
              >
                <Calendar className="h-4 w-4" />
                {siteConfig.hero.primaryCta}
              </a>

              <a
                href="#resources"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-amber-500/60 hover:bg-slate-800 sm:text-base"
              >
                <FileText className="h-4 w-4 text-amber-400" />
                {siteConfig.hero.ctaSecondary || siteConfig.hero.secondaryCta}
                <ArrowRight className="h-4 w-4 text-amber-400" />
              </a>
            </div>
          </div>

          {/* Right Teacher Portrait Placeholder */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-amber-500/40 via-amber-400/10 to-slate-700/30 blur-sm" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-[#111827] p-4 shadow-2xl">
                {/* Portrait Aspect Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                  <Image
                    src={siteConfig.teacher.portraitImage}
                    alt={siteConfig.teacher.fullTitle}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Floating Credential Strip */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B0F19]/90 px-4 py-3">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {siteConfig.teacher.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {siteConfig.teacher.credentials} • {siteConfig.locationSummary}
                    </p>
                  </div>
                  <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-400">
                    සා/පෙළ ගණිතය
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
