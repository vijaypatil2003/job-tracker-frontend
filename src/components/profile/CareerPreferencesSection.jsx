import SectionCard from "./SectionCard";
import { ProfileFormField, ProfileInput } from "./ProfileFormField";

const EMPLOYMENT_TYPES = ["Full Time", "Internship", "Contract", "Remote"];

export default function CareerPreferencesSection({
  register,
  errors,
  watch,
  setValue,
}) {
  const selected = watch("employmentTypes") || [];

  const toggle = (type) => {
    if (selected.includes(type)) {
      setValue(
        "employmentTypes",
        selected.filter((t) => t !== type),
      );
    } else {
      setValue("employmentTypes", [...selected, type]);
    }
  };

  return (
    <SectionCard
      title="Career Preferences"
      description="Help us match you to the right opportunities."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ProfileFormField label="Preferred Role" error={errors.preferredRole}>
          <ProfileInput
            placeholder="Frontend Engineer"
            hasError={!!errors.preferredRole}
            {...register("preferredRole")}
          />
        </ProfileFormField>

        <ProfileFormField
          label="Preferred Location"
          error={errors.preferredLocation}
        >
          <ProfileInput
            placeholder="Mumbai, Remote"
            hasError={!!errors.preferredLocation}
            {...register("preferredLocation")}
          />
        </ProfileFormField>

        <div className="sm:col-span-2">
          <span className="block text-[13px] font-medium text-[#334155] mb-2">
            Employment Type
          </span>
          <div
            role="group"
            aria-label="Employment Type"
            className="flex flex-wrap gap-2.5"
          >
            {EMPLOYMENT_TYPES.map((type) => {
              const active = selected.includes(type);
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(type)}
                  className={`inline-flex items-center gap-2 px-4 h-[38px] rounded-full text-[13px] font-medium border transition-colors ${
                    active
                      ? "bg-[#0E7490] border-[#0E7490] text-white shadow-sm ring-2 ring-[#26A9C9]/25"
                      : "bg-white border-[#CBD5E1] text-[#475569] hover:border-[#0E7490] hover:text-[#0E7490]"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors ${
                      active
                        ? "bg-white/20 border-white/60 text-white"
                        : "border-[#CBD5E1] text-transparent"
                    }`}
                    aria-hidden="true"
                  >
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2.5 6.2L5 8.7L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
