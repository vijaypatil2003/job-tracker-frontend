function timeAgo(date) {
  if (!date) return "";
  const parsed = new Date(date).getTime();
  if (Number.isNaN(parsed)) return "";
  const diff = Math.max(0, Date.now() - parsed);
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  return `${days}d ago`;
}

export default function ActivityFeed({ activities = [] }) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5">
      <h2 className="text-[14px] font-semibold text-[#0F172A] mb-4">
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <div className="py-6 flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-xl bg-[#EAF3F6] text-[#26A9C9] flex items-center justify-center mb-2.5">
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
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="text-[13px] font-medium text-[#0F172A]">
            No activity yet
          </p>
          <p className="text-[12px] text-[#64748B] mt-0.5">
            Updates appear here as you add or move applications.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {activities.map((log, i) => (
            <li key={log._id || i} className="flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-[#26A9C9] mt-1.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] text-[#0F172A]">
                  <span className="font-medium">{log.action}</span>
                  {log.job?.companyName && (
                    <span className="text-[#475569]">
                      {" "}
                      · {log.job.companyName}
                    </span>
                  )}
                  {log.job?.jobRole && (
                    <span className="text-[#64748B]">
                      {" "}
                      — {log.job.jobRole}
                    </span>
                  )}
                </p>
                {log.description && (
                  <p className="text-[12px] text-[#64748B] mt-0.5">
                    {log.description}
                  </p>
                )}
              </div>
              <span className="text-[11px] text-[#64748B] shrink-0">
                {timeAgo(log.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
