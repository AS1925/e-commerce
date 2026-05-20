import api, { authHeader } from "./api";

export const placeOrder = async (orderItems, totalAmount) => {
  const response = await api.post(
    "/orders",
    { orderItems, totalAmount },
    { headers: authHeader() }
  );
  return response.data;
};

export const fetchMyOrders = async () => {
  const response = await api.get("/orders/myorders", {
    headers: authHeader()
  });
  return response.data;
};

export const fetchAllOrders = async () => {
  const response = await api.get("/orders", { headers: authHeader() });
  return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
  const response = await api.put(
    `/orders/${orderId}`,
    { status },
    { headers: authHeader() }
  );
  return response.data;
};
