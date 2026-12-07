import { m } from "framer-motion";

const TABS = [
  { id: "login", label: "Sign in" },
  { id: "signup", label: "Create account" },
];

export default function AuthTabs({ tab, setTab }) {
  return (
    <div
      role="tablist"
      aria-label="Authentication mode"
      className="relative grid grid-cols-2 bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl p-1 mb-6"
    >
      {TABS.map(({ id, label }) => {
        const active = tab === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => setTab(id)}
            className={`relative z-10 py-2 text-[13px] font-semibold rounded-lg transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0E7490] ${
              active ? "text-[#0F172A]" : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            {active && (
              <m.span
                layoutId="auth-active-tab"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-lg bg-white border border-[#E2E8F0] shadow-xs -z-10"
              />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
}
