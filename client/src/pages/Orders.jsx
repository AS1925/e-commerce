import { useEffect, useState } from "react";
import { fetchMyOrders } from "../services/orderService";
import Loader from "../components/Loader";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await fetchMyOrders();
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Your Orders</h1>
        <p className="mt-2 text-slate-600">Review order status and recent purchases.</p>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="rounded-xl bg-rose-100 px-4 py-3 text-rose-900 shadow-sm">{error}</div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-700">You have not placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Order #{order._id.slice(-6)}</h2>
                  <p className="text-sm text-slate-600">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                  {order.status}
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {order.orderItems.map((item) => (
                  <div key={item.product._id} className="rounded-3xl border border-slate-200 p-4">
                    <h3 className="font-semibold text-slate-900">{item.product.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">Qty: {item.quantity}</p>
                    <p className="mt-2 text-sm text-slate-700">Item price: ₹{item.product.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-2 rounded-3xl bg-slate-50 p-4 text-slate-700 sm:flex-row sm:justify-between">
                <span className="font-medium">Order total</span>
                <span className="text-lg font-semibold">₹{order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
