import { m } from "framer-motion";

export default function DailyGoalCard({
  dailyGoal,
  dailyProgress,
  todayApplied,
  currentStreak,
  longestStreak,
}) {
  const clamped = Math.max(0, Math.min(100, Number(dailyProgress) || 0));

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 flex flex-col justify-between gap-4 h-full">
      <div>
        <h2 className="text-[14px] font-semibold text-[#0F172A] mb-4">
          Daily Goal
        </h2>

        {/* Progress */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[13px] text-[#64748B]">
              {todayApplied} of {dailyGoal} applications
            </span>
            <span className="text-[13px] font-semibold text-[#26A9C9]">
              {dailyProgress}%
            </span>
          </div>
          <div className="w-full h-2 bg-[#EAF3F6] rounded-full overflow-hidden">
            <m.div
              className="h-full w-full bg-[#26A9C9] rounded-full"
              style={{ transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: clamped / 100 }}
              transition={{
                duration: 0.75,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </div>
      </div>

      {/* Streak — aligned 2-column grid + monochromatic flame line icon */}
      <div className="grid grid-cols-[1fr_1fr_auto] items-center gap-3 pt-3.5 border-t border-[#F1F5F9]">
        <div>
          <p className="text-[11px] text-[#64748B] uppercase tracking-wide">
            Current Streak
          </p>
          <p className="text-[18px] font-bold text-[#0F172A] mt-0.5">
            {currentStreak}
            <span className="text-[13px] font-normal text-[#64748B] ml-1">
              days
            </span>
          </p>
        </div>

        <div className="pl-3 border-l border-[#E2E8F0]">
          <p className="text-[11px] text-[#64748B] uppercase tracking-wide">
            Longest
          </p>
          <p className="text-[18px] font-bold text-[#0F172A] mt-0.5">
            {longestStreak}
            <span className="text-[13px] font-normal text-[#64748B] ml-1">
              days
            </span>
          </p>
        </div>

        <div
          className="w-9 h-9 rounded-lg bg-[#EAF3F6] text-[#26A9C9] flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
