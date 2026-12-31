"use client";

import { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  MessageCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/config";

export default function McqQuiz() {
  const { title, subtitle, timeLimitSeconds, questions } = siteConfig.mcqQuiz;
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(timeLimitSeconds);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIdx];
  const selectedForCurrent = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = selectedForCurrent !== undefined;

  useEffect(() => {
    if (isFinished) return;
    if (timeLeft <= 0) {
      setIsFinished(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished, timeLeft]);

  const handleSelectOption = (optIndex) => {
    if (hasAnsweredCurrent || isFinished) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIndex,
    }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setTimeLeft(timeLimitSeconds);
    setIsFinished(false);
  };

  const score = questions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const shareScoreUrl = buildWhatsAppUrl(
    `ආයුබෝවන් ${siteConfig.teacher.name} සර්,\nමම වෙබ් අඩවියේ සා/පෙළ ගණිතය MCQ පරීක්ෂණයට පෙනී සිටියා.\n• ලකුණු: ${score} / ${questions.length} (${percentage}%)\nමට පන්ති පිළිබඳ වැඩිදුර විස්තර දැනගන්න පුළුවන්ද?`
  );

  return (
    <section
      id="quiz"
      className="border-t border-slate-800/70 bg-[#0E1422] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive Practice
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">{subtitle}</p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-2xl sm:p-8">
          {!isFinished ? (
            <>
              {/* Top Bar: Progress & Timer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400">
                    ප්‍රශ්නය {currentIdx + 1} / {questions.length}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {currentQuestion.topic}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F19] px-3 py-1.5 text-xs font-semibold text-slate-200">
                  <Clock className="h-3.5 w-3.5 text-amber-400" />
                  <span>
                    {minutes}:{seconds}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-500 transition-all duration-300"
                  style={{
                    width: `${((currentIdx + 1) / questions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question */}
              <h3 className="mt-6 text-lg font-bold leading-relaxed text-white sm:text-xl">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedForCurrent === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let btnClass =
                    "border-slate-700 bg-[#0B0F19] text-slate-200 hover:border-amber-500/60 hover:bg-slate-900";
                  if (hasAnsweredCurrent) {
                    if (isCorrect) {
                      btnClass =
                        "border-emerald-500/70 bg-emerald-500/15 text-emerald-200";
                    } else if (isSelected && !isCorrect) {
                      btnClass =
                        "border-red-500/70 bg-red-500/15 text-red-200";
                    } else {
                      btnClass =
                        "border-slate-800 bg-[#0B0F19]/50 text-slate-500";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${btnClass}`}
                    >
                      <span>
                        <strong className="mr-2 text-amber-400">
                          {String.fromCharCode(65 + idx)}.
                        </strong>
                        {opt}
                      </span>
                      {hasAnsweredCurrent && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation */}
              {hasAnsweredCurrent && (
                <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    පැහැදිලි කිරීම
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  මුල සිට අරඹන්න
                </button>

                <button
                  type="button"
                  disabled={!hasAnsweredCurrent}
                  onClick={handleNext}
                  className="rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {currentIdx < questions.length - 1
                    ? "ඊළඟ ප්‍රශ්නය →"
                    : "ප්‍රතිඵල බලන්න"}
                </button>
              </div>
            </>
          ) : (
            /* Result Summary */
            <div className="py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
                <Award className="h-8 w-8" />
              </div>

              <h3 className="mt-4 text-2xl font-bold text-white">
                ඔබේ ලකුණු: {score} / {questions.length} ({percentage}%)
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                {percentage >= 80
                  ? "විශිෂ්ටයි! ඔබේ ගණිත දැනුම ඉතා ඉහළ මට්ටමක පවතී."
                  : percentage >= 50
                  ? "හොඳ උත්සාහයක්! තවදුරටත් අභ්‍යාස කිරීමෙන් A සාමාර්ථයක් කරා යා හැක."
                  : "කලබල වෙන්න එපා! නිවැරදි මඟපෙන්වීම යටතේ මූලික කරුණු සිට ඉගෙනගෙන ඉහළ ලකුණු ලබාගත හැක."}
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={shareScoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:bg-amber-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  ප්‍රතිඵලය Sir ට WhatsApp කරන්න
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0B0F19] px-6 py-3 text-sm font-semibold text-white hover:border-amber-500/50"
                >
                  <RotateCcw className="h-4 w-4 text-amber-400" />
                  නැවත උත්සාහ කරන්න
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
