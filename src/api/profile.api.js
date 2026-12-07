import API from "./axios";

export const getProfile = async (signal) => {
  const response = await API.get("/profile", { signal });
  return response.data;
};

export const createProfile = async (data) => {
  const response = await API.post("/profile", data);
  return response.data;
};

export const updateProfile = async (data) => {
  const response = await API.put("/profile", data);
  return response.data;
};

export const parseResume = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);
  const response = await API.post("/resume/parse/parse-resume", formData, {
    timeout: 60000,
  });
  return response.data;
};
