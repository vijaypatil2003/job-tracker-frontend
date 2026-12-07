import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import DashboardLayout from "../../layouts/DashboardLayout";
import { createJob } from "../../api/jobs.api";
import { queryKeys } from "../../api/queryKeys";
import JobFormSection from "../../components/jobs/JobFormSection";
import {
  JobFormField,
  JobInput,
  JobSelect,
  JobTextarea,
} from "../../components/jobs/JobFormField";
import { isValidOptionalHttpUrl } from "../../utils/url";
import { toast } from "react-toastify";

const SOURCES = [
  "LinkedIn",
  "Naukri",
  "Indeed",
  "Referral",
  "Company Website",
  "AngelList",
  "Glassdoor",
  "Other",
];
const STATUSES = [
  "Not Applied",
  "Applied",
  "Interview",
  "Assignment",
  "HR Round",
  "Technical Round",
  "Rejected",
  "Offer Received",
  "Selected",
];

export default function QuickAddJobPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const prefill = location.state?.prefill;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      status: "Applied",
      source: "Other",
    },
  });

  useEffect(() => {
    if (prefill) {
      reset({
        status: "Applied",
        source: "Other",
        companyName:
          prefill.companyName && prefill.companyName !== "Not Found"
            ? prefill.companyName
            : "",
        jobRole:
          prefill.jobRole && prefill.jobRole !== "Not Found"
            ? prefill.jobRole
            : "",
        jobUrl:
          prefill.applyLink && prefill.applyLink !== "Not Found"
            ? prefill.applyLink
            : "",
        hrEmail:
          prefill.email && prefill.email !== "Not Found" ? prefill.email : "",
        phone:
          prefill.phone && prefill.phone !== "Not Found" ? prefill.phone : "",
        location:
          prefill.location && prefill.location !== "Not Found"
            ? prefill.location
            : "",
        jobDescription: prefill.jobDescription || "",
      });
    }
  }, [prefill, reset]);

  const mutation = useMutation({
    mutationFn: (data) => createJob(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.jobs.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.analytics.all });
      toast.success("Application saved.");
      navigate("/jobs");
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to save. Try again.");
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-lg border border-[#E2E8F0] bg-white flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:border-[#94A3B8] transition-colors"
            aria-label="Go back"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div>
            <h1 className="text-[18px] font-bold text-[#0F172A]">Quick Add</h1>
            <p className="text-[12px] text-[#64748B]">
              Save applications fast while actively applying.
            </p>
          </div>
          {prefill && (
            <span className="ml-auto text-[11px] font-medium bg-[#EAF3F6] text-[#26A9C9] border border-[#26A9C9]/20 px-2.5 py-1 rounded-full">
              AI prefilled
            </span>
          )}
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <JobFormSection title="Job Details">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <JobFormField
                label="Company Name"
                error={errors.companyName}
                required
              >
                <JobInput
                  placeholder="OpenAI"
                  hasError={!!errors.companyName}
                  {...register("companyName", {
                    required: "Company name is required.",
                  })}
                />
              </JobFormField>

              <JobFormField label="Job Role" error={errors.jobRole} required>
                <JobInput
                  placeholder="Frontend Engineer"
                  hasError={!!errors.jobRole}
                  {...register("jobRole", {
                    required: "Job role is required.",
                  })}
                />
              </JobFormField>

              <JobFormField label="Job URL" error={errors.jobUrl}>
                <JobInput
                  placeholder="https://..."
                  hasError={!!errors.jobUrl}
                  {...register("jobUrl", {
                    validate: (val) =>
                      isValidOptionalHttpUrl(val) ||
                      "Enter a valid http(s) URL.",
                  })}
                />
              </JobFormField>

              <JobFormField label="Location" error={errors.location}>
                <JobInput
                  placeholder="Pune, Remote"
                  hasError={!!errors.location}
                  {...register("location")}
                />
              </JobFormField>

              <JobFormField label="HR Email" error={errors.hrEmail}>
                <JobInput
                  type="email"
                  placeholder="hr@company.com"
                  hasError={!!errors.hrEmail}
                  {...register("hrEmail")}
                />
              </JobFormField>

              <JobFormField label="Phone" error={errors.phone}>
                <JobInput
                  placeholder="+91 98765 43210"
                  hasError={!!errors.phone}
                  {...register("phone")}
                />
              </JobFormField>

              <JobFormField label="Status" error={errors.status}>
                <JobSelect {...register("status")}>
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </JobSelect>
              </JobFormField>

              <JobFormField label="Source" error={errors.source}>
                <JobSelect {...register("source")}>
                  {SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </JobSelect>
              </JobFormField>

              <div className="sm:col-span-2">
                <JobFormField
                  label={
                    <span className="flex items-center gap-1.5">
                      Job Description
                      <span className="text-[11px] font-normal text-[#017896] bg-[#EAF3F6] px-2 py-0.5 rounded-full border border-[#26A9C9]/20">
                        Required for Fit Score
                      </span>
                    </span>
                  }
                  error={errors.jobDescription}
                >
                  <JobTextarea
                    rows={3}
                    placeholder="Paste job description here — required for AI fit scoring..."
                    {...register("jobDescription")}
                  />
                </JobFormField>
              </div>
            </div>
          </JobFormSection>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="flex-1 h-[44px] bg-[#26A9C9] hover:bg-[#1F9DBD] text-white text-[13px] font-semibold rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {mutation.isPending ? (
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
                  Saving...
                </>
              ) : (
                "Save Application"
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 h-[44px] bg-white border border-[#E2E8F0] hover:border-[#94A3B8] text-[#475569] text-[13px] font-medium rounded-xl transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
