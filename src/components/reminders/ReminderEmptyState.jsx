import Button from "../ui/Button";

export default function ReminderEmptyState({ onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center px-4">
      <div className="w-12 h-12 rounded-xl bg-[#EAF3F6] flex items-center justify-center mx-auto mb-4">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#26A9C9"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 01-3.46 0" />
        </svg>
      </div>
      <h2 className="text-[15px] font-semibold text-[#0F172A]">
        No reminders yet
      </h2>
      <p className="text-[13px] text-[#64748B] mt-1">
        Add reminders to stay on top of follow-ups and interviews.
      </p>
      <Button onClick={onAdd} className="mt-4">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <path
            d="M8 2v12M2 8h12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        Add Reminder
      </Button>
    </div>
  );
}
