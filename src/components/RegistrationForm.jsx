"use client";

import { useState } from "react";
import { CheckCircle2, MapPin, MessageCircle, Phone, Send, ShieldCheck } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/config";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    batch: siteConfig.batchOptions[0],
    schoolTown: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Hello ${siteConfig.teacher.name},`,
      `I would like to register for a class:`,
      ``,
      `• Student Name: ${formData.studentName.trim()}`,
      `• Grade / Batch: ${formData.batch}`,
      `• School / Town: ${formData.schoolTown.trim()}`,
      `• Phone Number: ${formData.phone.trim()}`,
    ].join("\n");

    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-800/70 bg-[#0E1422] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              ඉක්මන් ලියාපදිංචිය
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              WhatsApp හරහා තත්පර 30න් ලියාපදිංචි වන්න
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              පහත තොරතුරු පුරවා submit කළ විට {siteConfig.teacher.name} ගුරුතුමාගේ
              WhatsApp අංකය වෙත ඔබේ ලියාපදිංචි විස්තර ස්වයංක්‍රීයව යොමු වේ.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    තනි (Individual) සහ කණ්ඩායම් (Group) පන්ති
                  </p>
                  <p className="text-xs text-slate-400">
                    ඔබේ අවශ්‍යතාවය අනුව තනි පන්ති හෝ කුඩා කණ්ඩායම් පන්ති වේලාවන්
                    වෙන්කරවා ගැනීමට අමතන්න.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    පන්ති පැවැත්වෙන ආකාරය
                  </p>
                  <p className="text-xs text-slate-400">
                    {siteConfig.locationSummary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    සෘජු ඇමතුම්: {siteConfig.displayPhone}
                  </p>
                  <p className="text-xs text-slate-400">
                    දිනපතා පෙ.ව. 8.00 සිට රාත්‍රී 8.00 දක්වා විමසීම්
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-2xl sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Student Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="studentName"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    ශිෂ්‍යයාගේ නම (Student Name)
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="උදා: කසුන් බණ්ඩාර"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-amber-500"
                  />
                </div>

                {/* Grade / Batch */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="batch"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    ශ්‍රේණිය / පන්තිය (Grade / Batch)
                  </label>
                  <select
                    id="batch"
                    name="batch"
                    required
                    value={formData.batch}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-amber-500"
                  >
                    {siteConfig.batchOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* School / Town */}
                <div>
                  <label
                    htmlFor="schoolTown"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    පාසල / නගරය (School / Town)
                  </label>
                  <input
                    id="schoolTown"
                    name="schoolTown"
                    type="text"
                    required
                    value={formData.schoolTown}
                    onChange={handleChange}
                    placeholder="උදා: කතරගම"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-amber-500"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    දුරකථන අංකය (WhatsApp)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="උදා: 077 123 4567"
                    className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 hover:-translate-y-0.5 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp හරහා ලියාපදිංචි වන්න
                <Send className="h-4 w-4" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-amber-400" />
                Opens WhatsApp with your details pre-filled. No spam.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
