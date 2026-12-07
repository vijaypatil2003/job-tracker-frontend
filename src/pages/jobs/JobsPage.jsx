import { toast } from "react-toastify";
import { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import DashboardLayout from "../../layouts/DashboardLayout";
import Button from "../../components/ui/Button";
import { getAllJobs, deleteJob } from "../../api/jobs.api";
import { queryKeys } from "../../api/queryKeys";
import InlineStatusSelect from "../../components/jobs/InlineStatusSelect";
import HRCallDot from "../../components/jobs/HRCallDot";
import { safeExternalUrl } from "../../utils/url";

const PRIORITY_CONFIG = {
  Urgent: { color: "#EF4444", bg: "#FEF2F2" },
  High: { color: "#F59E0B", bg: "#FFFBEB" },
  Medium: { color: "#3B82F6", bg: "#EFF6FF" },
  Low: { color: "#94A3B8", bg: "#F8FAFC" },
};

const PRIORITY_WEIGHT = {
  Urgent: 4,
  High: 3,
  Medium: 2,
  Low: 1,
};

const STATUS_FILTERS = [
  "All",
  "Applied",
  "Interview",
  "Assignment",
  "HR Round",
  "Technical Round",
  "Offer Received",
  "Selected",
  "Rejected",
  "Not Applied",
];

const PER_PAGE = 10;

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isFollowUpOverdue(job) {
  if (!job?.followUpDate) return false;
  if (["Selected", "Rejected"].includes(job.status)) return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return new Date(job.followUpDate) < startOfToday;
}

function isFollowUpUpcoming(job) {
  if (!job?.followUpDate) return false;
  if (["Selected", "Rejected"].includes(job.status)) return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const nextWeek = new Date(startOfToday);
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(23, 59, 59, 999);
  const due = new Date(job.followUpDate);
  return due >= startOfToday && due <= nextWeek;
}

function PriorityBadge({ priority }) {
  if (!priority) return null;
  const config = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG["Medium"];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium"
      style={{ color: config.color, backgroundColor: config.bg }}
    >
      {priority}
    </span>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-[#F1F5F9]">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <td key={i} className="px-5 py-4">
          <div className="h-4 w-full animate-pulse rounded-lg bg-[#E2E8F0]" />
        </td>
      ))}
    </tr>
  );
}

function EmptyApplicationsIllustration() {
  return (
    <svg
      width="124"
      height="96"
      viewBox="0 0 124 96"
      fill="none"
      aria-hidden="true"
      className="mx-auto mb-5"
    >
      <rect x="12" y="16" width="100" height="68" rx="14" fill="#EAF3F6" />
      <rect
        x="24"
        y="28"
        width="76"
        height="44"
        rx="10"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.5"
      />
      <rect x="34" y="39" width="22" height="22" rx="6" fill="#26A9C9" fillOpacity="0.14" />
      <path
        d="M41 50h8M45 46v8"
        stroke="#26A9C9"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="64" y="42" width="26" height="5" rx="2.5" fill="#0F172A" fillOpacity="0.14" />
      <rect x="64" y="52" width="18" height="4" rx="2" fill="#64748B" fillOpacity="0.22" />
      <circle cx="102" cy="22" r="10" fill="#26A9C9" />
      <path
        d="M98.5 22l2.3 2.3 4.7-4.6"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DeleteConfirmModal({ job, onConfirm, onCancel, isDeleting }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 w-full max-w-sm mx-4 shadow-xl">
        <h3 className="text-[15px] font-semibold text-[#0F172A] mb-1">
          Delete Application
        </h3>
        <p className="text-[13px] text-[#64748B] mb-5">
          Are you sure you want to delete{" "}
          <span className="font-medium text-[#0F172A]">{job?.jobRole}</span> at{" "}
          <span className="font-medium text-[#0F172A]">{job?.companyName}</span>
          ? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex-1 bg-red-500 hover:bg-red-600"
          >
            {isDeleting ? (
              <>
                <svg
                  className="animate-spin size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Deleting...
              </>
            ) : (
              "Delete"
            )}
          </Button>
          <Button variant="secondary" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams, setSearchParams] = useSearchParams();

  const followUpFilter = searchParams.get("filter") || "";
  const initialStatus = searchParams.get("status");

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState(
    initialStatus && STATUS_FILTERS.includes(initialStatus)
      ? initialStatus
      : "All",
  );
  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    setPage(1);
  }, [followUpFilter]);

  const {
    data: jobs = [],
    isLoading: loading,
    isError,
    refetch,
  } = useQuery({
    queryKey: queryKeys.jobs.all,
    queryFn: async ({ signal }) => (await getAllJobs(signal)).data || [],
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => deleteJob(id),
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData(queryKeys.jobs.all, (old = []) =>
        old.filter((j) => j._id !== deletedId),
      );
      queryClient.invalidateQueries({ queryKey: queryKeys.analytics.all });
      setDeleteTarget(null);
      toast.success("Application deleted.");
    },
    onError: () => {
      toast.error("Failed to delete. Try again.");
    },
  });

  const updateJobInCache = (updatedJob) => {
    queryClient.setQueryData(queryKeys.jobs.all, (old = []) =>
      old.map((j) => (j._id === updatedJob._id ? updatedJob : j)),
    );
  };

  const statusCounts = useMemo(() => {
    const map = { All: jobs.length };
    for (const j of jobs) {
      map[j.status] = (map[j.status] || 0) + 1;
    }
    return map;
  }, [jobs]);

  const stats = useMemo(
    () => ({
      total: jobs.length,
      applied: jobs.filter((j) => j.status === "Applied").length,
      inProcess: jobs.filter((j) =>
        ["Interview", "HR Round", "Technical Round", "Assignment"].includes(
          j.status,
        ),
      ).length,
      selected: jobs.filter((j) => j.status === "Selected").length,
      rejected: jobs.filter((j) => j.status === "Rejected").length,
    }),
    [jobs],
  );

  const filtered = useMemo(() => {
    let list = [...jobs];
    if (followUpFilter === "overdue") {
      list = list.filter(isFollowUpOverdue);
    } else if (followUpFilter === "upcoming") {
      list = list.filter(isFollowUpUpcoming);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (j) =>
          j.companyName?.toLowerCase().includes(q) ||
          j.jobRole?.toLowerCase().includes(q),
      );
    }
    if (statusFilter !== "All") {
      list = list.filter((j) => j.status === statusFilter);
    }

    list.sort((a, b) => {
      if (sortField === "priority") {
        const aw = PRIORITY_WEIGHT[a.priority] || 0;
        const bw = PRIORITY_WEIGHT[b.priority] || 0;
        return sortDir === "asc" ? aw - bw : bw - aw;
      }
      if (sortField === "appliedDate" || sortField === "createdAt") {
        const at = a[sortField] ? new Date(a[sortField]).getTime() : 0;
        const bt = b[sortField] ? new Date(b[sortField]).getTime() : 0;
        return sortDir === "asc" ? at - bt : bt - at;
      }
      const av = (a[sortField] || "").toString().toLowerCase();
      const bv = (b[sortField] || "").toString().toLowerCase();
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === "asc" ? cmp : -cmp;
    });
    return list;
  }, [jobs, followUpFilter, searchQuery, statusFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PER_PAGE,
    safePage * PER_PAGE,
  );

  const toggleSort = (field) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const clearFollowUpFilter = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("filter");
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter("All");
    setPage(1);
    if (followUpFilter) clearFollowUpFilter();
  };

  const hasActiveFilters =
    !!searchQuery || statusFilter !== "All" || !!followUpFilter;
  const isTrueEmpty = !loading && !isError && jobs.length === 0;

  const SortIcon = ({ field }) => {
    if (sortField !== field)
      return (
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          className="opacity-30"
        >
          <path
            d="M8 3v10M4 9l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    return sortDir === "asc" ? (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 13V3M4 7l4-4 4 4"
          stroke="#26A9C9"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 3v10M4 9l4 4 4-4"
          stroke="#26A9C9"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  };

  return (
    <DashboardLayout title="Applications">
      <div className="max-w-7xl mx-auto space-y-5">
        {/* Header — single H1 and single primary CTA */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[20px] font-bold text-[#0F172A]">
              Applications
            </h1>
            <p className="text-[13px] text-[#64748B] mt-0.5">
              Track and manage your job hunt pipeline.
            </p>
          </div>
          {!isTrueEmpty && (
            <Button onClick={() => navigate("/jobs/add")}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 2v12M2 8h12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              Add Application
            </Button>
          )}
        </div>

        {/* Active Follow-up Filter Banner */}
        {(followUpFilter === "overdue" || followUpFilter === "upcoming") && (
          <div
            className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-[13px] ${
              followUpFilter === "overdue"
                ? "bg-red-50 border-red-200 text-red-700"
                : "bg-amber-50 border-amber-200 text-amber-700"
            }`}
          >
            <span>
              Showing applications with{" "}
              <span className="font-semibold">
                {followUpFilter === "overdue"
                  ? "overdue follow-ups"
                  : "follow-ups due in the next 7 days"}
              </span>
              .
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFollowUpFilter}
              className="underline shrink-0"
            >
              Clear filter
            </Button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Total", value: stats.total, color: "#26A9C9" },
            { label: "Applied", value: stats.applied, color: "#3B82F6" },
            { label: "In Process", value: stats.inProcess, color: "#8B5CF6" },
            { label: "Selected", value: stats.selected, color: "#10B981" },
            { label: "Rejected", value: stats.rejected, color: "#EF4444" },
          ].map((s, idx) => (
            <div
              key={s.label}
              className={`bg-white border border-[#E2E8F0] rounded-xl p-4 ${
                idx === 0
                  ? "col-span-2 sm:col-span-1 flex items-center justify-between sm:block"
                  : ""
              }`}
            >
              <p className="text-[12px] text-[#64748B]">{s.label}</p>
              <p
                className={`font-bold ${
                  idx === 0 ? "text-[26px] sm:text-[22px] sm:mt-0.5" : "text-[22px] mt-0.5"
                }`}
                style={{ color: s.color }}
              >
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Table card */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-[#F1F5F9]">
            {/* Search */}
            <div className="relative w-full sm:max-w-[280px]">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2"
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
              >
                <circle
                  cx="6.5"
                  cy="6.5"
                  r="5"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <path
                  d="M10 10l3.5 3.5"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search company or role..."
                className="w-full h-[38px] pl-9 pr-3 text-sm text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg outline-none placeholder:text-[#94A3B8] focus:border-[#26A9C9] focus:ring-2 focus:ring-[#26A9C9]/15 transition-colors"
              />
            </div>

            {/* Compact Status Dropdown + Reset */}
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="status-filter"
                className="text-[12px] font-medium text-[#64748B] shrink-0"
              >
                Status
              </label>
              <select
                id="status-filter"
                aria-label="Filter applications by status"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="h-[38px] px-3 text-[13px] text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg outline-none focus:border-[#26A9C9] focus:ring-2 focus:ring-[#26A9C9]/15 transition-colors"
              >
                {STATUS_FILTERS.map((s) => (
                  <option key={s} value={s}>
                    {s === "All"
                      ? `All Statuses (${statusCounts.All || 0})`
                      : `${s} (${statusCounts[s] || 0})`}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="shrink-0"
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full whitespace-nowrap text-left text-sm">
              <thead className="border-b border-[#F1F5F9] bg-[#F8FAFC]">
                <tr>
                  {[
                    { label: "Role / Company", field: "jobRole" },
                    { label: "Location", field: "location" },
                    { label: "Status", field: "status" },
                    { label: "Priority", field: "priority" },
                    { label: "Applied", field: "appliedDate" },
                    { label: "Source", field: "source" },
                  ].map(({ label, field }) => (
                    <th
                      key={label}
                      className="px-5 py-3 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleSort(field)}
                        className="px-0 h-auto font-semibold text-[11px] text-[#64748B] uppercase tracking-wider hover:bg-transparent hover:text-[#26A9C9]"
                      >
                        {label}
                        <SortIcon field={field} />
                      </Button>
                    </th>
                  ))}
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <SkeletonRow key={i} />
                  ))
                ) : isError ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-14 text-center space-y-3">
                      <p className="text-[14px] text-red-600">
                        Failed to load applications.
                      </p>
                      <Button onClick={() => refetch()}>Retry</Button>
                    </td>
                  </tr>
                ) : paginated.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-16 text-center whitespace-normal">
                      <EmptyApplicationsIllustration />
                      <h2 className="text-[16px] font-semibold text-[#0F172A]">
                        {hasActiveFilters
                          ? "No matching applications"
                          : "Start tracking your job hunt"}
                      </h2>
                      <p className="text-[13px] text-[#64748B] mt-1.5 max-w-md mx-auto leading-relaxed">
                        {searchQuery
                          ? `No results found for "${searchQuery}". Try another keyword or reset your filters.`
                          : hasActiveFilters
                            ? "No applications match your current status or follow-up filter."
                            : "Save roles you apply to, monitor recruiter follow-ups, and run AI fit scores against your resume."}
                      </p>
                      <div className="mt-6">
                        {hasActiveFilters ? (
                          <Button variant="secondary" onClick={clearAllFilters}>
                            Clear Filters
                          </Button>
                        ) : (
                          <Button
                            size="lg"
                            onClick={() => navigate("/jobs/add")}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M8 2v12M2 8h12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                            Add Your First Application
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginated.map((job) => {
                    const safeUrl = safeExternalUrl(job.jobUrl);
                    return (
                      <tr
                        key={job._id}
                        onClick={() => navigate(`/jobs/${job._id}`)}
                        className="group cursor-pointer hover:bg-[#F8FAFC] transition-colors"
                      >
                        {/* Role + Company */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative inline-flex shrink-0">
                              <div className="w-9 h-9 rounded-lg bg-[#EAF3F6] border border-[#E2E8F0] flex items-center justify-center text-[13px] font-semibold text-[#26A9C9]">
                                {job.companyName?.charAt(0)?.toUpperCase() ||
                                  "?"}
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 z-10">
                                <HRCallDot
                                  job={job}
                                  onUpdated={updateJobInCache}
                                />
                              </div>
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold text-[#0F172A]">
                                {job.jobRole || "—"}
                              </p>
                              <p className="text-[12px] text-[#64748B]">
                                {job.companyName || "—"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Location */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-1.5 text-[12px] text-[#64748B]">
                            <svg
                              width="13"
                              height="13"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <path
                                d="M8 1.5C5.79 1.5 4 3.29 4 5.5c0 3.25 4 9 4 9s4-5.75 4-9c0-2.21-1.79-4-4-4z"
                                stroke="currentColor"
                                strokeWidth="1.25"
                              />
                              <circle
                                cx="8"
                                cy="5.5"
                                r="1.5"
                                stroke="currentColor"
                                strokeWidth="1.25"
                              />
                            </svg>
                            {job.location || "—"}
                          </div>
                          <div className="text-[11px] text-[#94A3B8] mt-0.5">
                            {job.jobType || "—"}
                          </div>
                        </td>

                        {/* Status — inline editable */}
                        <td
                          className="px-5 py-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <InlineStatusSelect
                            job={job}
                            onUpdated={updateJobInCache}
                          />
                        </td>

                        {/* Priority */}
                        <td className="px-5 py-4">
                          <PriorityBadge priority={job.priority} />
                        </td>

                        {/* Applied Date */}
                        <td className="px-5 py-4 text-[12px] text-[#64748B]">
                          {formatDate(job.appliedDate)}
                        </td>

                        {/* Source */}
                        <td className="px-5 py-4 text-[12px] text-[#64748B]">
                          {job.source || "—"}
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-1 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 transition-opacity">
                            {safeUrl && (
                              <a
                                href={safeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#26A9C9] hover:bg-[#EAF3F6] transition-colors"
                                title="Open job URL"
                                aria-label="Open job URL"
                              >
                                <svg
                                  width="14"
                                  height="14"
                                  viewBox="0 0 16 16"
                                  fill="none"
                                >
                                  <path
                                    d="M6 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1v-3M9 2h5v5M8 8l6-6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </a>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDeleteTarget(job);
                              }}
                              className="w-7 h-7 p-0 hover:text-red-500 hover:bg-red-50"
                              title="Delete"
                              aria-label="Delete application"
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9a1 1 0 001 1h6a1 1 0 001-1l1-9"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filtered.length > PER_PAGE && (
            <div className="flex items-center justify-between px-5 py-4 border-t border-[#F1F5F9]">
              <span className="text-[12px] text-[#64748B]">
                Showing{" "}
                <span className="font-medium text-[#0F172A]">
                  {(safePage - 1) * PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium text-[#0F172A]">
                  {Math.min(safePage * PER_PAGE, filtered.length)}
                </span>{" "}
                of{" "}
                <span className="font-medium text-[#0F172A]">
                  {filtered.length}
                </span>
              </span>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete modal */}
      {deleteTarget && (
        <DeleteConfirmModal
          job={deleteTarget}
          onConfirm={() => deleteMutation.mutate(deleteTarget._id)}
          onCancel={() => setDeleteTarget(null)}
          isDeleting={deleteMutation.isPending}
        />
      )}
    </DashboardLayout>
  );
}
