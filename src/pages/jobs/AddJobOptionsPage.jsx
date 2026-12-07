import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { extractJobDetails } from "../../api/ai.api";
import DashboardLayout from "../../layouts/DashboardLayout";

const EXTRACTED_FIELDS = [
  "Company Name",
  "Job Role",
  "Location",
  "HR Email",
  "Phone",
  "Salary",
  "Apply Link",
  "Experience",
];

export default function AddJobOptionsPage() {
  const navigate = useNavigate();
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const extractAndNavigate = async (route) => {
    if (!jd.trim()) {
      navigate(route);
      return;
    }
    try {
      setLoading(true);
      setError("");
      const res = await extractJobDetails(jd);
      navigate(route, {
        state: {
          prefill: {
            ...res.data,
            jobDescription: jd,
          },
        },
      });
    } catch {
      setError("AI extraction failed. Opening form with your job description...");
      timerRef.current = setTimeout(() => {
        navigate(route, { state: { prefill: { jobDescription: jd } } });
      }, 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-7">
          <h1 className="text-[20px] font-bold text-[#0F172A]">
            Add Job Application
          </h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">
            Paste a job description to auto-fill, or add manually.
          </p>
        </div>

        {/* JD Paste Box */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 mb-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#0F172A]">
                  Paste Job Description
                </p>
                <p className="text-[12px] text-[#94A3B8]">
                  AI extracts details automatically
                </p>
              </div>
            </div>
            <span className="text-[11px] text-[#94A3B8] bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-full">
              Optional
            </span>
          </div>

          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the full job description here — company name, role, location, salary, HR email and apply link will be extracted automatically..."
            rows={5}
            className="w-full px-3 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg outline-none placeholder:text-[#94A3B8] focus:border-[#26A9C9] focus:ring-2 focus:ring-[#26A9C9]/15 transition-all resize-none"
          />

          {/* Extracted fields tags */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {EXTRACTED_FIELDS.map((f) => (
              <span
                key={f}
                className="text-[11px] text-[#64748B] bg-[#F1F5F9] px-2.5 py-1 rounded-full border border-[#E2E8F0]"
              >
                {f}
              </span>
            ))}
          </div>

          {error && (
            <p className="text-xs text-red-600 mt-2.5 flex items-center gap-1.5">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8"
                  cy="8"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M8 5v3M8 10h.01"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              {error}
            </p>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* Quick Add */}
          <button
            type="button"
            onClick={() => extractAndNavigate("/jobs/quick-add")}
            disabled={loading}
            className="text-left bg-white border border-[#E2E8F0] hover:border-[#26A9C9] rounded-xl p-5 cursor-pointer transition-all group disabled:opacity-60"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#ECFDF5] flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="text-[10px] font-medium bg-[#ECFDF5] text-[#10B981] px-2 py-0.5 rounded-full border border-[#10B981]/20">
                Most used
              </span>
            </div>
            <h3 className="text-[14px] font-semibold text-[#0F172A] mb-1">
              Quick Add
            </h3>
            <p className="text-[12.5px] text-[#64748B] leading-relaxed mb-4">
              Minimal fields. Save jobs fast while actively applying.
            </p>
            <div className="flex items-center gap-1 text-[12.5px] font-medium text-[#10B981] group-hover:gap-2 transition-all">
              Open quick form
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>

          {/* Detailed Add */}
          <button
            type="button"
            onClick={() => extractAndNavigate("/jobs/detailed-add")}
            disabled={loading}
            className="text-left bg-white border border-[#E2E8F0] hover:border-[#26A9C9] rounded-xl p-5 cursor-pointer transition-all group disabled:opacity-60"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#EEF2FF] flex items-center justify-center">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
            </div>
            <h3 className="text-[14px] font-semibold text-[#0F172A] mb-1">
              Detailed Add
            </h3>
            <p className="text-[12.5px] text-[#64748B] leading-relaxed mb-4">
              Full tracking — salary, priority, notes, timeline and more.
            </p>
            <div className="flex items-center gap-1 text-[12.5px] font-medium text-[#6366F1] group-hover:gap-2 transition-all">
              Open detailed form
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>
        </div>

        {/* Extract button — full width below cards */}
        {jd.trim() && (
          <button
            type="button"
            onClick={() => extractAndNavigate("/jobs/detailed-add")}
            disabled={loading}
            className="w-full h-[44px] flex items-center justify-center gap-2 bg-[#26A9C9] hover:bg-[#1F9DBD] text-white text-[13px] font-semibold rounded-xl transition-colors disabled:opacity-60"
          >
            {loading ? (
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
                Extracting with AI...
              </>
            ) : (
              <>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
                Extract with AI & Open Detailed Form
              </>
            )}
          </button>
        )}
      </div>
    </DashboardLayout>
  );
}
