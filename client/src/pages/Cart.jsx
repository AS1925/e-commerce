import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCartItems, removeCartItem, updateCartItem } from "../services/cartService";
import { placeOrder } from "../services/orderService";
import { getImageUrl } from "../utils/imageUrl";
import Loader from "../components/Loader";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await getCartItems();
      setCartItems(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantityChange = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartItem(itemId, quantity);
      setCartItems((current) =>
        current.map((item) => (item._id === itemId ? { ...item, quantity } : item))
      );
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeCartItem(itemId);
      setCartItems((current) => current.filter((item) => item._id !== itemId));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0),
    [cartItems]
  );

  const handleCheckout = async () => {
    try {
      setError(null);
      setMessage(null);

      if (!cartItems.length) {
        setMessage("Your cart is empty.");
        return;
      }

      const orderItems = cartItems.map((item) => ({
        product: item.product._id,
        quantity: item.quantity
      }));

      await placeOrder(orderItems, totalAmount);
      await Promise.all(cartItems.map((item) => removeCartItem(item._id)));
      setCartItems([]);
      setMessage("Order placed successfully.");
      setTimeout(() => navigate("/orders"), 1200);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Your Cart</h1>
        <p className="mt-2 text-slate-600">Review items, update quantities, and checkout.</p>
      </div>

      {message && (
        <div className="mb-4 rounded-xl bg-emerald-100 px-4 py-3 text-emerald-900 shadow-sm">{message}</div>
      )}
      {error && (
        <div className="mb-4 rounded-xl bg-rose-100 px-4 py-3 text-rose-900 shadow-sm">{error}</div>
      )}

      {loading ? (
        <Loader />
      ) : cartItems.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-700">Your cart is empty.</p>
          <button onClick={() => navigate("/")} className="mt-4 rounded-3xl bg-cyan-600 px-5 py-3 text-white transition hover:bg-cyan-500">
            Shop now
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
                <img
                  src={getImageUrl(item.product?.image) || "https://images.unsplash.com/photo-1606813902792-06d7bf2293cd?auto=format&fit=crop&w=800&q=80"}
                  alt={item.product?.title}
                  className="h-28 w-full rounded-3xl object-cover sm:w-28"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-slate-900">{item.product?.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">₹{item.product?.price?.toFixed(2)} each</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      className="rounded-full bg-slate-200 px-3 py-1 text-slate-700"
                    >
                      -
                    </button>
                    <span className="min-w-[2rem] text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                      className="rounded-full bg-slate-200 px-3 py-1 text-slate-700"
                    >
                      +
                    </button>
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="rounded-full bg-rose-100 px-3 py-1 text-rose-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-slate-700">
                <span>Items:</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="flex items-center justify-between text-slate-900 text-xl font-semibold">
                <span>Total</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handleCheckout} className="mt-6 w-full rounded-3xl bg-cyan-600 px-4 py-3 text-white transition hover:bg-cyan-500">
              Place order
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
