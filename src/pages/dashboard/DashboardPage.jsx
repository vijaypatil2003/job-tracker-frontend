import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, m } from "framer-motion";
import DashboardLayout from "../../layouts/DashboardLayout";
import Button from "../../components/ui/Button";
import DashboardLoader from "../../components/dashboard/DashboardLoader";
import StatsCard from "../../components/dashboard/StatsCard";
import StatusBreakdown from "../../components/dashboard/StatusBreakdown";
import DailyGoalCard from "../../components/dashboard/DailyGoalCard";
import MonthlyChart from "../../components/dashboard/MonthlyChart";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import FollowUpAlert from "../../components/dashboard/FollowUpAlert";
import {
  getDashboardStats,
  getMonthlyAnalytics,
  getRecentActivity,
} from "../../api/analytics.api";
import { queryKeys } from "../../api/queryKeys";

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.03,
    },
  },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: EASE },
  },
};

const statsGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const statItemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: EASE },
  },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const overviewQuery = useQuery({
    queryKey: queryKeys.analytics.overview,
    queryFn: async ({ signal }) => (await getDashboardStats(signal)).data,
  });

  const monthlyQuery = useQuery({
    queryKey: queryKeys.analytics.monthly,
    queryFn: async ({ signal }) => (await getMonthlyAnalytics(signal)).data,
  });

  const activityQuery = useQuery({
    queryKey: queryKeys.analytics.activity(10),
    queryFn: async ({ signal }) => (await getRecentActivity(10, signal)).data,
  });

  const loading =
    overviewQuery.isLoading ||
    monthlyQuery.isLoading ||
    activityQuery.isLoading;

  const hasError =
    overviewQuery.isError || monthlyQuery.isError || activityQuery.isError;

  const refetchAll = () => {
    overviewQuery.refetch();
    monthlyQuery.refetch();
    activityQuery.refetch();
  };

  const overview = overviewQuery.data;
  const monthly = monthlyQuery.data || [];
  const activity = activityQuery.data || [];

  return (
    <DashboardLayout title="Dashboard">
      <AnimatePresence mode="wait">
        {loading ? (
          <DashboardLoader key="loader" />
        ) : hasError ? (
          <m.div
            key="error"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="flex items-center justify-center py-24"
          >
            <div className="text-center space-y-3">
              <p className="text-[14px] text-red-600">
                Failed to load dashboard.
              </p>
              <Button type="button" onClick={refetchAll}>
                Retry
              </Button>
            </div>
          </m.div>
        ) : (
          <m.main
            key="dashboard-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-5 max-w-6xl w-full mx-auto"
          >
            {/* Page Header — single H1 */}
            <m.div
              variants={sectionVariants}
              className="flex items-center justify-between gap-4"
            >
              <div>
                <h1 className="text-[20px] font-bold text-[#0F172A]">
                  Dashboard
                </h1>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  Overview of your job search momentum and follow-ups.
                </p>
              </div>
              <Button onClick={() => navigate("/jobs/add")}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 2v12M2 8h12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Add Application
              </Button>
            </m.div>

            {/* Follow-up alerts */}
            {(overview?.overdueFollowUps > 0 ||
              overview?.upcomingFollowUps > 0) && (
              <m.div variants={sectionVariants}>
                <FollowUpAlert
                  overdue={overview?.overdueFollowUps}
                  upcoming={overview?.upcomingFollowUps}
                />
              </m.div>
            )}

            {/* Top stats — staggered entrance */}
            <m.div
              variants={statsGridVariants}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <m.div variants={statItemVariants}>
                <StatsCard
                  label="Total Applied"
                  value={overview?.total ?? 0}
                  sub="all time"
                  color="#26A9C9"
                  icon={
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  }
                />
              </m.div>
              <m.div variants={statItemVariants}>
                <StatsCard
                  label="Applied Today"
                  value={overview?.todayApplied ?? 0}
                  sub={`goal: ${overview?.dailyGoal ?? 0}`}
                  color="#10B981"
                  icon={
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  }
                />
              </m.div>
              <m.div variants={statItemVariants}>
                <StatsCard
                  label="Success Rate"
                  value={`${overview?.successRate ?? 0}%`}
                  sub="selected / total"
                  color="#8B5CF6"
                  icon={
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                  }
                />
              </m.div>
              <m.div variants={statItemVariants}>
                <StatsCard
                  label="Interview Rate"
                  value={`${overview?.interviewConversionRate ?? 0}%`}
                  sub="interviews / applied"
                  color="#F59E0B"
                  icon={
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                    </svg>
                  }
                />
              </m.div>
            </m.div>

            {/* Middle row */}
            <m.div
              variants={sectionVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-5"
            >
              <div className="lg:col-span-2">
                <StatusBreakdown byStatus={overview?.byStatus} />
              </div>
              <div>
                <DailyGoalCard
                  dailyGoal={overview?.dailyGoal ?? 5}
                  dailyProgress={overview?.dailyProgress ?? 0}
                  todayApplied={overview?.todayApplied ?? 0}
                  currentStreak={overview?.currentStreak ?? 0}
                  longestStreak={overview?.longestStreak ?? 0}
                />
              </div>
            </m.div>

            {/* Bottom row */}
            <m.div
              variants={sectionVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-5"
            >
              <div className="lg:col-span-2">
                <MonthlyChart data={monthly} />
              </div>
              <div>
                <ActivityFeed activities={activity} />
              </div>
            </m.div>
          </m.main>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
