import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import Button from "../../components/ui/Button";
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

  if (loading) {
    return (
      <DashboardLayout title="Dashboard">
        <div className="flex items-center justify-center py-24">
          <div className="flex items-center gap-3 text-[#64748B]">
            <svg
              className="animate-spin size-5 text-[#26A9C9]"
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
            <span className="text-[14px]">Loading dashboard…</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (hasError) {
    return (
      <DashboardLayout title="Dashboard">
        <div className="flex items-center justify-center py-24">
          <div className="text-center space-y-3">
            <p className="text-[14px] text-red-600">
              Failed to load dashboard.
            </p>
            <Button type="button" onClick={refetchAll}>
              Retry
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const overview = overviewQuery.data;
  const monthly = monthlyQuery.data || [];
  const activity = activityQuery.data || [];

  return (
    <DashboardLayout title="Dashboard">
      <main className="space-y-5 max-w-6xl w-full mx-auto">
        {/* Page Header — single H1 */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[20px] font-bold text-[#0F172A]">Dashboard</h1>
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
        </div>

        {/* Follow-up alerts */}
        <FollowUpAlert
          overdue={overview?.overdueFollowUps}
          upcoming={overview?.upcomingFollowUps}
        />

        {/* Top stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
        </div>

        {/* Middle row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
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
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <MonthlyChart data={monthly} />
          </div>
          <div>
            <ActivityFeed activities={activity} />
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
