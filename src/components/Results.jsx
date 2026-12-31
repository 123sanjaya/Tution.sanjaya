import { Award, Quote, School } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function Results() {
  return (
    <section id="results" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            විශිෂ්ට ප්‍රතිඵල
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            සිසුන්ගේ ප්‍රතිඵල සහ අදහස්
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            සාමාන්‍ය පෙළ ගණිතයෙන් විශිෂ්ට A සාමාර්ථ ලබාගත් සිසුන්ගේ අදහස්.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((student) => (
            <article
              key={student.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all hover:border-amber-500/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400">
                    <Award className="h-3.5 w-3.5" />
                    {student.result}
                  </span>
                  <Quote className="h-5 w-5 text-slate-600" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300">
                  &ldquo;{student.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-4">
                <p className="text-base font-bold text-white">{student.name}</p>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <School className="h-3.5 w-3.5 text-amber-400" />
                  <span>{student.school}</span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-slate-500">
                  {student.batch}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
