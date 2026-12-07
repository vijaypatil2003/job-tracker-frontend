import Button from "../ui/Button";

const FILTERS = ["All", "Pending", "Overdue", "Completed"];
const TYPES = ["all", "follow-up", "interview", "deadline", "task", "general"];

export default function ReminderFilters({
  activeFilter,
  setActiveFilter,
  activeType,
  setActiveType,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Status filters */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {FILTERS.map((f) => (
          <Button
            key={f}
            variant={activeFilter === f ? "primary" : "secondary"}
            size="sm"
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </Button>
        ))}
      </div>

      {/* Type filter — styled consistently with status filter buttons */}
      <div className="relative self-start sm:self-auto">
        <select
          aria-label="Filter reminders by type"
          value={activeType}
          onChange={(e) => setActiveType(e.target.value)}
          className="appearance-none h-[32px] pl-3 pr-8 text-[12px] font-medium text-[#475569] bg-white border border-[#E2E8F0] hover:border-[#94A3B8] rounded-lg outline-none focus:border-[#26A9C9] focus:ring-2 focus:ring-[#26A9C9]/15 cursor-pointer transition-colors"
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t === "all"
                ? "All Types"
                : t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
