const STATUS_CONFIG = [
  { key: "Applied", color: "#3B82F6", bg: "#EFF6FF" },
  { key: "Interview", color: "#8B5CF6", bg: "#F5F3FF" },
  { key: "Assignment", color: "#F59E0B", bg: "#FFFBEB" },
  { key: "HR Round", color: "#EC4899", bg: "#FDF2F8" },
  { key: "Technical Round", color: "#6366F1", bg: "#EEF2FF" },
  { key: "Offer Received", color: "#10B981", bg: "#ECFDF5" },
  { key: "Selected", color: "#059669", bg: "#D1FAE5" },
  { key: "Rejected", color: "#EF4444", bg: "#FEF2F2" },
  { key: "Not Applied", color: "#64748B", bg: "#F8FAFC" },
];

export default function StatusBreakdown({ byStatus = {} }) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
      <h2 className="text-[14px] font-semibold text-[#0F172A] mb-4">
        Status Breakdown
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {STATUS_CONFIG.map(({ key, color, bg }, idx) => (
          <div
            key={key}
            className={`rounded-xl p-3 border border-[#F1F5F9] flex ${
              idx === 0
                ? "col-span-2 sm:col-span-1 flex-row items-center justify-between sm:flex-col sm:items-start gap-1"
                : "flex-col gap-1"
            }`}
            style={{ backgroundColor: bg }}
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#475569]">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
              {key}
            </span>
            <span className="text-[20px] font-bold text-[#0F172A] leading-tight">
              {byStatus[key] ?? 0}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
