import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, m } from "framer-motion";
import BrandPanel from "../../components/auth/BrandPanel";
import AuthTabs from "../../components/auth/AuthTabs";
import LoginForm from "../../components/auth/LoginForm";
import SignupForm from "../../components/auth/SignupForm";

const EASE = [0.22, 1, 0.36, 1];

export default function AuthPage() {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/dashboard", { replace: true });
  }, [navigate]);

  return (
    <div className="flex min-h-screen bg-[#EAF3F6] font-sans">
      {/* Left — Job Tracker Showcase */}
      <BrandPanel />

      {/* Right — Minimal Animated Auth Card */}
      <main className="flex flex-1 items-center justify-center px-5 sm:px-8 py-10">
        <div className="w-full max-w-[430px]">
          {/* Mobile Brand Header */}
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="flex lg:hidden items-center justify-between mb-6"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#0E7490] flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="4" width="10" height="10" rx="2" fill="white" />
                  <rect
                    x="18"
                    y="4"
                    width="10"
                    height="10"
                    rx="2"
                    fill="white"
                    fillOpacity="0.6"
                  />
                  <rect
                    x="4"
                    y="18"
                    width="10"
                    height="10"
                    rx="2"
                    fill="white"
                    fillOpacity="0.6"
                  />
                  <rect
                    x="18"
                    y="18"
                    width="10"
                    height="10"
                    rx="2"
                    fill="white"
                    fillOpacity="0.3"
                  />
                </svg>
              </div>
              <span className="text-[#0F172A] text-[15px] font-semibold">
                Job Tracker Pro
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#0E7490] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-full">
              Job Search OS
            </span>
          </m.div>

          {/* Auth Card */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE }}
            className="bg-white rounded-2xl shadow-sm border border-[#E2E8F0] p-6 sm:p-8"
          >
            {/* Card header */}
            <div className="mb-5">
              <AnimatePresence mode="wait">
                <m.div
                  key={tab}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE }}
                >
                  <h1 className="text-[22px] font-bold text-[#0F172A] tracking-tight">
                    {tab === "login"
                      ? "Sign in to your tracker"
                      : "Start tracking your job hunt"}
                  </h1>
                  <p className="text-[13px] text-[#64748B] mt-1">
                    {tab === "login"
                      ? "Pick up right where you left off with your applications."
                      : "Create a free workspace for your applications and resume fit."}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>

            {/* Segmented Tabs with spring indicator */}
            <AuthTabs tab={tab} setTab={setTab} />

            {/* Active Form Only (clean AnimatePresence swap, zero hidden tabbable inputs) */}
            <AnimatePresence mode="wait">
              {tab === "login" ? (
                <m.div
                  key="login-form"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <LoginForm navigate={navigate} />
                </m.div>
              ) : (
                <m.div
                  key="signup-form"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <SignupForm navigate={navigate} />
                </m.div>
              )}
            </AnimatePresence>
          </m.div>

          {/* Clean minimal footer without dead links */}
          <p className="text-center text-[12px] text-[#64748B] mt-5">
            Track applications, AI fit scores, and follow-ups in one private
            workspace.
          </p>
        </div>
      </main>
    </div>
  );
}
