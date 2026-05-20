import api, { authHeader } from "./api";

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const response = await api.post("/upload", formData, {
    headers: {
      ...authHeader()
    }
  });
  return response.data;
};
