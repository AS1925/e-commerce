import api, { authHeader } from "./api";

export const getCartItems = async () => {
  const response = await api.get("/cart", { headers: authHeader() });
  return response.data;
};

export const addToCart = async (product, quantity = 1) => {
  const response = await api.post(
    "/cart",
    { product, quantity },
    { headers: authHeader() }
  );
  return response.data;
};

export const updateCartItem = async (id, quantity) => {
  const response = await api.put(
    `/cart/${id}`,
    { quantity },
    { headers: authHeader() }
  );
  return response.data;
};

export const removeCartItem = async (id) => {
  const response = await api.delete(`/cart/${id}`, {
    headers: authHeader()
  });
  return response.data;
};
