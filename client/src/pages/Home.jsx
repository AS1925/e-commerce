import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchProducts } from "../services/productService";
import { addToCart } from "../services/cartService";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../utils/imageUrl";
import Loader from "../components/Loader";

const fallbackImage = "/uploads/default-product.svg";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = async (productId) => {
    if (!user) {
      navigate("/login/user");
      return;
    }

    try {
      setMessage(null);
      await addToCart(productId, 1);
      setMessage("Item added to cart.");
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  const categories = ["All", ...new Set(products.map((product) => product.category || "General"))];
  const visibleProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All" || (product.category || "General") === selectedCategory;
    const searchText = `${product.title} ${product.description} ${product.category}`.toLowerCase();
    return matchesCategory && searchText.includes(search.trim().toLowerCase());
  });

  return (
    <div>
      <section
        className="mb-10 overflow-hidden rounded-[2rem] px-6 py-14 text-white shadow-lg"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15, 23, 42, 0.78), rgba(15, 23, 42, 0.78)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1500&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-200">
            Shop laptops, mobiles, and smart devices
          </p>
          <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">
            Discover top tech deals in one place
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-cyan-100">
            Browse curated laptops and smartphones with live discounts, add them to your cart, and checkout quickly.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
            >
              Shop laptops & mobiles
            </button>
            <button
              type="button"
              onClick={() => navigate("/login/user")}
              className="rounded-3xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/20"
            >
              Login to get started
            </button>
          </div>
          {user?.role === "admin" && (
            <div className="mt-6 rounded-3xl bg-white/10 p-4 text-center text-sm text-cyan-100 shadow-inner sm:mx-auto sm:max-w-xl">
              <p className="font-medium">You are signed in as admin.</p>
              <button
                type="button"
                onClick={() => navigate("/admin")}
                className="mt-3 inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-cyan-400"
              >
                Open admin dashboard
              </button>
            </div>
          )}
        </div>
      </section>

      {message && (
        <div className="mb-4 rounded-xl bg-emerald-100 px-4 py-3 text-emerald-900 shadow-sm">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 rounded-xl bg-rose-100 px-4 py-3 text-rose-900 shadow-sm">
          {error}
        </div>
      )}

      {loading ? (
        <Loader />
      ) : (
        <>
          <section className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">Product catalog</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Showing {visibleProducts.length} of {products.length} items
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search products"
                  className="min-w-0 rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500 sm:w-64"
                />
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                  className="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-cyan-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {visibleProducts.length === 0 ? (
            <div className="rounded-xl bg-slate-100 px-4 py-8 text-center text-slate-700">
              No products match your search.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
            <article key={product._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div
                role="button"
                onClick={() => navigate(`/product/${product._id}`)}
                className="aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 cursor-pointer"
              >
                <img
                  src={getImageUrl(product.image) || fallbackImage}
                  alt={product.title}
                  onError={(event) => {
                    event.currentTarget.src = fallbackImage;
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{product.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">{product.category || "General"}</p>
                </div>
                <p className="text-slate-700 line-clamp-3">{product.description}</p>
                <div className="flex items-center justify-between gap-3">
                  {product.discountPercent > 0 ? (
                    <div>
                      <span className="text-lg font-bold text-cyan-600">₹{(product.price * (1 - product.discountPercent/100)).toFixed(2)}</span>
                      <span className="ml-2 text-sm text-slate-500 line-through">₹{product.price.toFixed(2)}</span>
                    </div>
                  ) : (
                    <span className="text-lg font-bold text-cyan-600">₹{product.price.toFixed(2)}</span>
                  )}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </span>
                </div>
                <button
                  disabled={product.stock <= 0}
                  onClick={() => handleAddToCart(product._id)}
                  className="w-full rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                >
                  Add to cart
                </button>
              </div>
            </article>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
