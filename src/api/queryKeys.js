export const queryKeys = {
  profile: ["profile"],
  jobs: {
    all: ["jobs"],
    detail: (id) => ["jobs", "detail", id],
  },
  analytics: {
    all: ["analytics"],
    overview: ["analytics", "overview"],
    monthly: ["analytics", "monthly"],
    activity: (limit = 10) => ["analytics", "activity", limit],
  },
  reminders: {
    all: ["reminders"],
    upcoming: ["reminders", "upcoming"],
  },
};
