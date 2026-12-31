import { Clock, ExternalLink, Play } from "lucide-react";
import { siteConfig } from "@/data/config";

export default function VideoLessons() {
  return (
    <section id="videos" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              නොමිලේ පාඩම් වීඩියෝ
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              YouTube ආදර්ශ පාඩම්
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              පන්තියේ ඉගැන්වීම් රටාව සහ ගැටලු විසඳන සරල ක්‍රමවේදය මෙම ආදර්ශ
              වීඩියෝ මගින් නරඹන්න.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.videoLessons.map((video) => (
            <a
              key={video.id}
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] transition-all hover:border-amber-500/50 hover:-translate-y-0.5"
            >
              {/* Video Thumbnail Placeholder */}
              <div>
                <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-slate-800 via-[#111827] to-slate-950 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/30 transition-transform group-hover:scale-110">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-slate-950/85 px-2 py-1 text-[11px] font-semibold text-slate-200">
                    <Clock className="h-3 w-3 text-amber-400" />
                    {video.duration}
                  </span>
                  <span className="absolute top-3 left-3 rounded-md bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-300">
                    {video.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-white transition-colors group-hover:text-amber-400">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {video.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800/80 px-5 py-3 text-xs font-semibold text-amber-400">
                <span>YouTube හි නරඹන්න</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
