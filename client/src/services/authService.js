import api, { authHeader } from "./api";

export const loginUser = async (email, password) => {
  const response = await api.post("/auth/user/login", { email, password });
  return response.data;
};

export const loginAdmin = async (email, password) => {
  const response = await api.post("/auth/admin/login", { email, password });
  return response.data;
};

export const register = async (name, email, password) => {
  const response = await api.post("/auth/register", { name, email, password });
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/auth/profile", {
    headers: authHeader()
  });
  return response.data;
};
