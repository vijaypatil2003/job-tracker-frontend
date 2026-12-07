import { forwardRef } from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-[#26A9C9] hover:bg-[#1F9DBD] active:bg-[#1A8FAB] text-white border border-transparent shadow-xs",
  secondary:
    "bg-white hover:bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:border-[#94A3B8]",
  ghost:
    "bg-transparent hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] border border-transparent",
};

const SIZE_CLASSES = {
  sm: "h-[32px] px-3 text-[12px] rounded-lg",
  md: "h-[38px] px-4 text-[13px] rounded-lg",
  lg: "h-[46px] px-6 text-[14px] font-semibold rounded-xl",
};

const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    type = "button",
    className = "",
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26A9C9] ${
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
      } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;
