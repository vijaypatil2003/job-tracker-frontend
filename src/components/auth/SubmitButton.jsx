import { m } from "framer-motion";

export default function SubmitButton({ isLoading, label, loadingLabel }) {
  return (
    <m.button
      type="submit"
      disabled={isLoading}
      aria-busy={isLoading}
      whileTap={isLoading ? undefined : { scale: 0.99 }}
      className="w-full h-[46px] flex items-center justify-center gap-2 bg-[#0E7490] hover:bg-[#0B5E75] active:bg-[#094D61] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7490] shadow-sm"
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin size-4 opacity-90"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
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
          {loadingLabel}
        </>
      ) : (
        label
      )}
    </m.button>
  );
}
