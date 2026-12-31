"use client";

import { useState } from "react";
import { BookOpen, CheckCircle2, Download, FileText } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function Resources() {
  const [notice, setNotice] = useState(null);

  const handleDownloadClick = (e, resource) => {
    if (resource.downloadUrl === "#resources") {
      e.preventDefault();
      setNotice(
        `Sample link clicked: "${resource.title}". Replace downloadUrl in src/data/config.js with your PDF or Google Drive link.`
      );
    }
  };

  return (
    <section
      id="resources"
      className="border-y border-slate-800/70 bg-[#0E1422] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            නොමිලේ අධ්‍යයන සම්පත්
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            නොමිලේ ආදර්ශ ප්‍රශ්න පත්‍ර සහ සටහන්
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            {siteConfig.teacher.name} ගුරුතුමා විසින් සකස් කරන ලද ආදර්ශ ප්‍රශ්න පත්‍ර,
            සූත්‍ර එකතුව සහ ජ්‍යාමිතිය සටහන් නොමිලේ බාගත කරගන්න.
          </p>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{notice}</span>
            </div>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="shrink-0 font-semibold text-amber-400 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.resources.map((item) => (
            <a
              key={item.id}
              href={item.downloadUrl}
              onClick={(e) => handleDownloadClick(e, item)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-5 transition-all hover:border-amber-500/50 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                    <FileText className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-medium text-slate-400">
                    {item.type}
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {item.category}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-800 pt-3.5 text-xs font-semibold text-amber-400">
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>Download PDF</span>
                <BookOpen className="ml-auto h-3.5 w-3.5 text-slate-500" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
