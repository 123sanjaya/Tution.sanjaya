"use client";

import { useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle, Video } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/config";

export default function Timetable() {
  const [selectedStream, setSelectedStream] = useState(
    siteConfig.timetableCategories[0]
  );

  const filteredClasses =
    selectedStream === siteConfig.timetableCategories[0]
      ? siteConfig.timetable
      : siteConfig.timetable.filter((item) => item.stream === selectedStream);

  return (
    <section id="timetable" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              පන්ති කාලසටහන
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              2027 නව පන්ති කාලසටහන
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              ඔබේ ශ්‍රේණිය තෝරාගෙන කාලසටහන පරීක්ෂා කරන්න. තනි (Individual) සහ
              කණ්ඩායම් (Group) පන්ති සඳහා දැන්ම අමතන්න හෝ WhatsApp හරහා
              ආසනයක් වෙන්කරගන්න.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {siteConfig.timetableCategories.map((category) => {
              const active = selectedStream === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedStream(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                      : "border border-slate-800 bg-[#111827] text-slate-300 hover:border-amber-500/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredClasses.map((cls) => {
            const reserveUrl = buildWhatsAppUrl(
              `Hello ${siteConfig.teacher.name}, I would like to reserve a seat for:\n• Batch: ${cls.stream} - ${cls.subject}\n• Schedule: ${cls.day} (${cls.time})\n• Location: ${cls.hall}`
            );

            const isOnlineOnly = cls.hall.toLowerCase().includes("online");

            return (
              <div
                key={cls.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-all hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/5"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-400">
                      {cls.stream}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      {cls.badge}
                    </span>
                  </div>

                  {/* Subject */}
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {cls.subject}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {cls.medium} • {cls.mode}
                  </p>

                  {/* Details */}
                  <div className="mt-5 space-y-2.5 border-t border-slate-800/90 pt-4 text-sm text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{cls.day}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{cls.time}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {isOnlineOnly ? (
                        <Video className="h-4 w-4 shrink-0 text-amber-400" />
                      ) : (
                        <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                      )}
                      <span className="font-medium text-white">{cls.hall}</span>
                    </div>
                  </div>
                </div>

                {/* Reserve CTA */}
                <a
                  href={reserveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-400 transition-all hover:bg-amber-500 hover:text-slate-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  ආසනය වෙන්කරගන්න (WhatsApp)
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
