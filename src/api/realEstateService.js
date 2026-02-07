import api from "./axios";

export const getRealEstates = (params) => api.get("real-estates", { params });

export const getRealEstate = (id) =>
  api.get(`real-estates/${id}`);

export const createRealEstate = (data) =>
  api.post("real-estates", data);

export const updateRealEstate = (id, data) =>
  api.put(`real-estates/${id}`, data);

export const deleteRealEstate = (id) =>
  api.delete(`real-estates/${id}`);

export const getRecentDeleted = (params) => api.get("recent-deleted", { params });
