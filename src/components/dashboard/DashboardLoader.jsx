import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";

const LOADING_MESSAGES = [
  "Syncing your job pipeline…",
  "Calculating conversion rates…",
  "Checking follow-up alerts…",
];

const EASE = [0.22, 1, 0.36, 1];

function ShimmerBar({ className = "" }) {
  return <div className={`skeleton-shimmer rounded-md ${className}`} />;
}

export default function DashboardLoader() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <m.div
      key="dashboard-loader"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.22, ease: EASE } }}
      className="space-y-5 max-w-6xl w-full mx-auto"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      {/* Top Signal-Pulse Hero Banner */}
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="bg-white border border-[#E2E8F0] rounded-xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden"
      >
        <div className="flex items-center gap-4">
          {/* Concentric Radar Pulse Crest */}
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            {[0, 0.55, 1.1].map((delay, idx) => (
              <m.span
                key={idx}
                className="absolute inset-0 rounded-xl border border-[#26A9C9]/45"
                initial={{ scale: 0.85, opacity: 0.6 }}
                animate={{ scale: 1.65, opacity: 0 }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  delay,
                  ease: "easeOut",
                }}
              />
            ))}
            <m.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-10 h-10 rounded-xl bg-[#26A9C9] flex items-center justify-center shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="4" width="10" height="10" rx="2" fill="white" />
                <rect
                  x="18"
                  y="4"
                  width="10"
                  height="10"
                  rx="2"
                  fill="white"
                  fillOpacity="0.6"
                />
                <rect
                  x="4"
                  y="18"
                  width="10"
                  height="10"
                  rx="2"
                  fill="white"
                  fillOpacity="0.6"
                />
                <rect
                  x="18"
                  y="18"
                  width="10"
                  height="10"
                  rx="2"
                  fill="white"
                  fillOpacity="0.3"
                />
              </svg>
            </m.div>
          </div>

          <div className="text-center sm:text-left">
            <p className="text-[14px] font-semibold text-[#0F172A]">
              Preparing your workspace
            </p>
            <div className="h-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <m.p
                  key={msgIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="text-[12.5px] text-[#64748B]"
                >
                  {LOADING_MESSAGES[msgIndex]}
                </m.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Sleek sweeping progress track */}
        <div className="w-full sm:w-44 h-1.5 bg-[#EAF3F6] rounded-full overflow-hidden">
          <m.div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#26A9C9]/40 via-[#26A9C9] to-[#26A9C9]/40"
            animate={{ x: ["-100%", "200%"] }}
            transition={{
              duration: 1.25,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </m.div>

      {/* Top KPI Skeletons */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <m.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 * i, ease: EASE }}
            className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex items-start gap-4"
          >
            <ShimmerBar className="w-10 h-10 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
              <ShimmerBar className="h-3 w-20" />
              <ShimmerBar className="h-6 w-14" />
              <ShimmerBar className="h-2.5 w-16" />
            </div>
          </m.div>
        ))}
      </div>

      {/* Middle Row Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.18, ease: EASE }}
          className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4"
        >
          <ShimmerBar className="h-4 w-32" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-3 border border-[#F1F5F9] bg-[#F8FAFC] space-y-2 ${
                  idx === 0 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <ShimmerBar className="h-2.5 w-16" />
                <ShimmerBar className="h-5 w-10" />
              </div>
            ))}
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.24, ease: EASE }}
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between gap-4"
        >
          <div className="space-y-4">
            <ShimmerBar className="h-4 w-24" />
            <div className="space-y-2">
              <div className="flex justify-between">
                <ShimmerBar className="h-3 w-28" />
                <ShimmerBar className="h-3 w-8" />
              </div>
              <ShimmerBar className="h-2 w-full rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-[1fr_1fr_auto] items-center gap-3 pt-3.5 border-t border-[#F1F5F9]">
            <div className="space-y-2">
              <ShimmerBar className="h-2.5 w-16" />
              <ShimmerBar className="h-5 w-12" />
            </div>
            <div className="space-y-2 pl-3 border-l border-[#E2E8F0]">
              <ShimmerBar className="h-2.5 w-14" />
              <ShimmerBar className="h-5 w-12" />
            </div>
            <ShimmerBar className="w-9 h-9 rounded-lg" />
          </div>
        </m.div>
      </div>

      {/* Bottom Row Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.28, ease: EASE }}
          className="lg:col-span-2 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4"
        >
          <ShimmerBar className="h-4 w-44" />
          <div className="h-28 flex items-end gap-3 pt-4">
            {[45, 70, 35, 85, 55, 65, 90, 50].map((h, idx) => (
              <div
                key={idx}
                className="flex-1 skeleton-shimmer rounded-t-md"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.32, ease: EASE }}
          className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4"
        >
          <ShimmerBar className="h-4 w-28" />
          <div className="space-y-3">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="flex items-center gap-3">
                <ShimmerBar className="w-2 h-2 rounded-full shrink-0" />
                <ShimmerBar className="h-3 flex-1" />
                <ShimmerBar className="h-2.5 w-10" />
              </div>
            ))}
          </div>
        </m.div>
      </div>
    </m.div>
  );
}
