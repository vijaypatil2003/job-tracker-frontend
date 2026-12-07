import { m } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const PREVIEW_ROWS = [
  {
    initial: "S",
    role: "Frontend Engineer",
    company: "Stripe",
    stage: "Technical Round",
    stageColor: "#4338CA",
    stageBg: "#EEF2FF",
    fit: "89% Fit",
  },
  {
    initial: "V",
    role: "Product Engineer",
    company: "Vercel",
    stage: "Interview",
    stageColor: "#6D28D9",
    stageBg: "#F5F3FF",
    fit: "92% Fit",
  },
  {
    initial: "L",
    role: "UI Engineer",
    company: "Linear",
    stage: "Offer Received",
    stageColor: "#047857",
    stageBg: "#ECFDF5",
    fit: "94% Fit",
  },
];

const HIGHLIGHTS = [
  "AI Job Description Extractor",
  "Resume-to-Role Fit Score",
  "Follow-up & Interview Reminders",
];

export default function BrandPanel() {
  return (
    <aside className="hidden lg:flex lg:w-[48%] xl:w-[46%] shrink-0 bg-gradient-to-br from-[#094D61] via-[#0E7490] to-[#1D9AB8] flex-col justify-between px-12 xl:px-14 py-12 relative overflow-hidden">
      {/* Subtle animated ambient background shapes */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <m.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-28 -right-24 w-[400px] h-[400px] rounded-full bg-white/15 blur-2xl"
        />
        <m.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: 1.5,
            ease: "easeInOut",
          }}
          className="absolute -bottom-24 -left-24 w-[340px] h-[340px] rounded-full bg-[#26A9C9]/30 blur-2xl"
        />
      </div>

      <div className="relative z-10 flex flex-col justify-between h-full gap-8">
        {/* Brand Header */}
        <m.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center backdrop-blur-xs">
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
            </div>
            <span className="text-white text-[17px] font-semibold tracking-tight">
              Job Tracker Pro
            </span>
          </div>

          <span className="text-[11px] font-medium text-white/90 bg-white/15 border border-white/20 px-2.5 py-1 rounded-full">
            Career Workspace
          </span>
        </m.div>

        {/* Hero Copy */}
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
          className="space-y-3"
        >
          <h2 className="text-white text-[30px] xl:text-[32px] font-bold leading-[1.2] tracking-tight">
            Track every application.
            <br />
            Land your next role faster.
          </h2>
          <p className="text-white/80 text-[14.5px] leading-relaxed max-w-md">
            Keep applications organized, never miss a recruiter follow-up, and
            measure how well your resume matches every role.
          </p>
        </m.div>

        {/* Animated Minimal Live Pipeline Card */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          className="bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl shadow-black/15 border border-white/60 space-y-2.5"
        >
          <div className="flex items-center justify-between pb-2 border-b border-[#F1F5F9]">
            <span className="text-[12px] font-semibold text-[#0F172A]">
              Active Pipeline
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0E7490] bg-[#EAF3F6] px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#26A9C9] animate-pulse" />
              3 interviews active
            </span>
          </div>

          <div className="space-y-2">
            {PREVIEW_ROWS.map((row, idx) => (
              <m.div
                key={row.company}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.28 + idx * 0.09,
                  ease: EASE,
                }}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]/80"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#EAF3F6] border border-[#E2E8F0] flex items-center justify-center text-[12px] font-bold text-[#0E7490] shrink-0">
                    {row.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#0F172A] truncate">
                      {row.role}
                    </p>
                    <p className="text-[11px] text-[#64748B] truncate">
                      {row.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline-flex text-[10.5px] font-semibold text-[#0E7490] bg-[#EAF3F6] px-2 py-0.5 rounded-full">
                    {row.fit}
                  </span>
                  <span
                    className="text-[10.5px] font-medium px-2.5 py-0.5 rounded-full"
                    style={{
                      color: row.stageColor,
                      backgroundColor: row.stageBg,
                    }}
                  >
                    {row.stage}
                  </span>
                </div>
              </m.div>
            ))}
          </div>
        </m.div>

        {/* Bottom Feature Pills */}
        <m.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.45, ease: EASE }}
          className="flex flex-wrap gap-x-5 gap-y-2 pt-2 border-t border-white/15"
        >
          {HIGHLIGHTS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-white/90 text-[12.5px] font-medium"
            >
              <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 6.2L5 8.7L9.5 3.5"
                    stroke="white"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </m.ul>
      </div>
    </aside>
  );
}
