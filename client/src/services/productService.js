import api, { authHeader } from "./api";

export const fetchProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (product) => {
  const response = await api.post("/products", product, {
    headers: authHeader()
  });
  return response.data;
};
