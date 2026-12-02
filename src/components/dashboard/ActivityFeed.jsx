import { useTheme } from "../../theme/ThemeContext";

function timeAgo(date) {
  const diff = Date.now() - new Date(date);
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  return `${days}d ago`;
}

export default function ActivityFeed({ activities = [] }) {
  const { t } = useTheme();

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: t.glass,
        border: `1px solid ${t.glassBorder}`,
        backdropFilter: "blur(14px)",
      }}
    >
      <h3
        className="text-[14px] font-semibold mb-4"
        style={{ color: t.text, fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Recent Activity
      </h3>

      {activities.length === 0 ? (
        <div
          className="py-8 text-center text-[13px]"
          style={{ color: t.textFaint }}
        >
          No activity yet. Add your first application.
        </div>
      ) : (
        <ul className="space-y-3">
          {activities.map((log, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                style={{ background: t.accent }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px]" style={{ color: t.text }}>
                  <span className="font-medium">{log.action}</span>
                  {log.job?.companyName && (
                    <span style={{ color: t.textDim }}>
                      {" "}
                      · {log.job.companyName}
                    </span>
                  )}
                  {log.job?.jobRole && (
                    <span style={{ color: t.textFaint }}>
                      {" "}
                      — {log.job.jobRole}
                    </span>
                  )}
                </p>
                {log.description && (
                  <p
                    className="text-[12px] mt-0.5"
                    style={{ color: t.textFaint }}
                  >
                    {log.description}
                  </p>
                )}
              </div>
              <span
                className="text-[11px] shrink-0"
                style={{ color: t.textFaint }}
              >
                {timeAgo(log.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
