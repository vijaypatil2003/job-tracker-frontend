import { Link } from "react-router-dom";
import Button from "../ui/Button";

export default function DashboardTopbar({ user, onMenuClick }) {
  return (
    <header className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 sm:px-6 py-3 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="w-8 h-8 p-0"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 4h12M2 8h12M2 12h12"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </Button>
        <span className="text-[14px] font-semibold text-[#0F172A]">
          Job Tracker Pro
        </span>
      </div>

      <Link
        to="/profile"
        aria-label="Open profile"
        className="w-8 h-8 rounded-full bg-[#26A9C9] flex items-center justify-center text-white text-[13px] font-semibold shrink-0"
      >
        {user?.name?.[0]?.toUpperCase() || "U"}
      </Link>
    </header>
  );
}
