import { forwardRef, useId, useState } from "react";

export const TextInput = forwardRef(
  ({ id, hasError, errorId, type = "text", className = "", ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className="relative">
        <input
          id={id}
          ref={ref}
          type={inputType}
          aria-invalid={hasError ? "true" : undefined}
          aria-describedby={hasError && errorId ? errorId : undefined}
          className={`w-full h-[46px] pl-4 ${
            isPassword ? "pr-11" : "pr-4"
          } text-sm text-[#0F172A] bg-white border rounded-xl outline-none placeholder:text-[#64748B]/70 transition-colors ${
            hasError
              ? "border-red-400 bg-red-50/50 focus:border-red-500 focus:ring-2 focus:ring-red-500/15"
              : "border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#0E7490] focus:ring-2 focus:ring-[#26A9C9]/20"
          } ${className}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0E7490]"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}
      </div>
    );
  },
);
TextInput.displayName = "TextInput";

export function FormField({ label, htmlFor, error, labelRight, children }) {
  const fallbackId = useId();
  const fieldId = htmlFor || fallbackId;
  const errorId = `${fieldId}-error`;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={fieldId}
          className="block text-[13px] font-medium text-[#334155]"
        >
          {label}
        </label>
        {labelRight}
      </div>
      {typeof children === "function" ? children({ fieldId, errorId }) : children}
      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}
