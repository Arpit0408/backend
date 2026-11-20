import api from "./axios";

export const createShortUrl = async (url) => {
  const response = await api.post("/url", { url });
  return response.data;
};

export const getUrls = async () => {
  const response = await api.get("/url");
  return response.data;
};

export const deleteUrl = async (shortCode) => {
  const response = await api.delete(`/url/${shortCode}`);
  return response.data;
};
