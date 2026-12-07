import { API } from "..";

export const getApplications = async (params = {}) => {
  const response = await API.get("/api/application", { params });
  return response.data;
};

export const createApplication = async (formData) => {
  const response = await API.post("/api/application", formData);
  return response.data;
};

export const updateApplication = async (id, formData) => {
  const response = await API.put(`/api/application/${id}`, formData);
  return response.data;
};

export const deleteApplication = async (id) => {
  const response = await API.delete(`/api/application/${id}`);
  return response.data;
};
