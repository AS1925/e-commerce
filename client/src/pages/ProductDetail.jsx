import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../services/productService";
import { placeOrder } from "../services/orderService";
import { addToCart } from "../services/cartService";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../utils/imageUrl";
import Loader from "../components/Loader";

const fallbackImage = "/uploads/default-product.svg";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setMessage(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) return navigate("/login/user");
    try {
      await addToCart(product._id, 1);
      setMessage("Added to cart.");
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  const handleBuyNow = async () => {
    if (!user) return navigate("/login/user");

    try {
      setMessage(null);
      const orderItems = [{ product: product._id, quantity: 1 }];
      const res = await placeOrder(orderItems);
      setMessage(res.message || "Order placed.");
      navigate("/orders");
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  if (loading) return <Loader />;

  if (!product) return <div className="rounded-xl bg-rose-100 p-4 text-rose-900">Product not found</div>;

  const discountedPrice = +(product.price * (1 - (product.discountPercent || 0) / 100)).toFixed(2);

  return (
    <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-sm">
      {message && <div className="mb-4 rounded-xl bg-emerald-100 px-4 py-3 text-emerald-900">{message}</div>}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-100 p-4">
          <img
            src={getImageUrl(product.image) || fallbackImage}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
            className="w-full rounded-xl object-cover"
          />
        </div>

        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="mt-2 text-sm text-slate-500">{product.category || "General"}</p>
          <p className="mt-4 text-slate-700">{product.description}</p>

          <div className="mt-4 space-y-2">
            {product.discountPercent > 0 ? (
              <div>
                <span className="text-lg font-bold text-cyan-600">₹{discountedPrice}</span>
                <span className="ml-2 text-sm text-slate-500 line-through">₹{product.price.toFixed(2)}</span>
                <span className="ml-2 rounded-full bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-700">{product.discountPercent}% off</span>
              </div>
            ) : (
              <div className="text-lg font-bold text-cyan-600">₹{product.price.toFixed(2)}</div>
            )}

            <div className="text-sm text-slate-600">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</div>
          </div>

          <div className="mt-6 flex gap-3">
            <button disabled={product.stock <= 0} onClick={handleAddToCart} className="rounded-3xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Add to cart</button>
            <button disabled={product.stock <= 0} onClick={handleBuyNow} className="rounded-3xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white">Buy now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
