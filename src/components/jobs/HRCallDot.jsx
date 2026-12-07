import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateJob } from "../../api/jobs.api";
import { queryKeys } from "../../api/queryKeys";
import { toast } from "react-toastify";

const STATUS_CYCLE = [
  "not_called",
  "called",
  "responded_opening",
  "responded_no_opening",
];

const STATUS_CONFIG = {
  not_called: {
    color: "#EF4444",
    bg: "#FEF2F2",
    label: "Not Called",
    tooltip: "Haven't called HR yet",
  },
  called: {
    color: "#F59E0B",
    bg: "#FFFBEB",
    label: "Called",
    tooltip: "Called HR — waiting for response",
  },
  responded_opening: {
    color: "#10B981",
    bg: "#ECFDF5",
    label: "Opening Confirmed",
    tooltip: "HR responded — opening confirmed",
  },
  responded_no_opening: {
    color: "#94A3B8",
    bg: "#F8FAFC",
    label: "No Opening",
    tooltip: "HR responded — no opening",
  },
};

export default function HRCallDot({ job, onUpdated }) {
  const queryClient = useQueryClient();
  const current = job.hrCallStatus || "not_called";
  const config = STATUS_CONFIG[current] || STATUS_CONFIG.not_called;

  const mutation = useMutation({
    mutationFn: (nextStatus) =>
      updateJob(job._id, { hrCallStatus: nextStatus }),
    onSuccess: (res, nextStatus) => {
      const nextConfig = STATUS_CONFIG[nextStatus];
      onUpdated?.(res.data);
      queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.jobs.detail(job._id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.analytics.all });
      toast.success(`HR call status: ${nextConfig.label}`);
    },
    onError: () => {
      toast.error("Failed to update HR call status.");
    },
  });

  const handleClick = (e) => {
    e.stopPropagation();
    const currentIndex = STATUS_CYCLE.indexOf(current);
    const nextStatus = STATUS_CYCLE[(currentIndex + 1) % STATUS_CYCLE.length];
    mutation.mutate(nextStatus);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={mutation.isPending}
      title={config.tooltip}
      className="relative shrink-0 focus:outline-none disabled:cursor-wait"
      aria-label={config.tooltip}
    >
      <span
        className="block w-3 h-3 rounded-full border-2 border-white shadow-sm transition-colors duration-200"
        style={{ backgroundColor: config.color }}
      />
      {mutation.isPending && (
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-50"
          style={{ backgroundColor: config.color }}
        />
      )}
    </button>
  );
}
