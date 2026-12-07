import API from "./axios";

export const getDashboardStats = async (signal) => {
  const response = await API.get("/analytics/overview", { signal });
  return response.data;
};

export const getMonthlyAnalytics = async (signal) => {
  const response = await API.get("/analytics/monthly", { signal });
  return response.data;
};

export const getRecentActivity = async (limit = 10, signal) => {
  const response = await API.get("/analytics/activity", {
    params: { limit },
    signal,
  });
  return response.data;
};
