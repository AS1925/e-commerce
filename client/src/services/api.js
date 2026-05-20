import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export const authHeader = () => {
  const storedUser = localStorage.getItem("userInfo");
  if (storedUser) {
    const { token } = JSON.parse(storedUser);
    return {
      Authorization: `Bearer ${token}`
    };
  }
  return {};
};

export default api;
