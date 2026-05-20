import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchAllOrders, updateOrderStatus } from "../services/orderService";
import { createProduct } from "../services/productService";
import { uploadImage } from "../services/uploadService";
import { getImageUrl } from "../utils/imageUrl";
import Loader from "../components/Loader";

const AdminDashboard = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [productForm, setProductForm] = useState({
    title: "",
    description: "",
    price: "",
    discountPercent: "",
    category: "",
    stock: "",
    image: ""
  });
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewError, setPreviewError] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await fetchAllOrders();
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      const updated = await updateOrderStatus(orderId, status);
      setOrders((current) => current.map((order) => (order._id === orderId ? updated : order)));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    if (name === "image") {
      setSelectedImageFile(null);
      setPreviewError(false);
      setUploadError(null);
      setPreviewUrl(value ? getImageUrl(value) : "");
    }
    setProductForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setUploadError(null);
    setPreviewError(false);
    setSelectedImageFile(file);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setProductForm((prev) => ({ ...prev, image: "" }));
    } else {
      setPreviewUrl(productForm.image ? getImageUrl(productForm.image) : "");
    }
  };

  const handleCreateProduct = async (event) => {
    event.preventDefault();
    try {
      setMessage(null);
      setError(null);
      setUploadError(null);

      let imageUrl = productForm.image;
      if (selectedImageFile) {
        const uploadResult = await uploadImage(selectedImageFile);
        imageUrl = getImageUrl(uploadResult.imageUrl);
      }

      const newProduct = {
        title: productForm.title,
        description: productForm.description,
        price: Number(productForm.price),
        discountPercent: Number(productForm.discountPercent) || 0,
        category: productForm.category,
        stock: Number(productForm.stock) || 0,
        image: imageUrl
      };

      await createProduct(newProduct);
      setMessage("Product created successfully.");
      setSelectedImageFile(null);
      setPreviewUrl("");
      setProductForm({
        title: "",
        description: "",
        price: "",
        discountPercent: "",
        category: "",
        stock: "",
        image: ""
      });
    } catch (err) {
      setUploadError(err.response?.data?.message || err.message);
    }
  };

  if (user?.role !== "admin") {
    return (
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Admin access required</h1>
        <p className="mt-2 text-slate-600">Only admin users can access this dashboard.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage orders, update statuses, and add new products.</p>
        <div className="mt-4 rounded-3xl bg-cyan-50 p-4 text-sm text-slate-700">
          <p className="font-medium text-cyan-900">Admin access active</p>
          <p className="mt-1">Use this page to create new products, paste image URLs, and manage customer orders.</p>
        </div>
      </div>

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

      <div className="mb-8 rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Create new product</h2>
        <p className="mt-2 text-sm text-slate-600">Add product details and paste the full image URL here.</p>
        <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleCreateProduct}>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Title</span>
            <input
              name="title"
              value={productForm.title}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Category</span>
            <input
              name="category"
              value={productForm.category}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-slate-700">Description</span>
            <textarea
              name="description"
              value={productForm.description}
              onChange={handleFormChange}
              rows={4}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Price</span>
            <input
              name="price"
              type="number"
              value={productForm.price}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              required
              min="0"
              step="0.01"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Stock</span>
            <input
              name="stock"
              type="number"
              value={productForm.stock}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              min="0"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Discount %</span>
            <input
              name="discountPercent"
              type="number"
              value={productForm.discountPercent}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              min="0"
              max="100"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-slate-700">Image URL</span>
            <input
              name="image"
              type="url"
              value={productForm.image}
              onChange={handleFormChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500"
              placeholder="https://example.com/product.jpg"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="text-sm font-medium text-slate-700">Upload image file</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageFileChange}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none file:mr-4 file:rounded-full file:border-0 file:bg-cyan-500 file:px-4 file:py-2 file:text-sm file:text-white"
            />
          </label>
          {previewUrl && (
            <div className="sm:col-span-2 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-sm font-medium text-slate-700">Preview</span>
              <div className="mt-3 h-48 overflow-hidden rounded-3xl bg-white shadow-sm">
                <img
                  src={previewUrl}
                  alt="Product preview"
                  onError={() => setPreviewError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
              {previewError && (
                <p className="mt-3 text-sm text-rose-600">Unable to preview this image. Check that the address is correct.</p>
              )}
            </div>
          )}
          {uploadError && (
            <div className="sm:col-span-2 rounded-3xl bg-rose-100 px-4 py-3 text-sm text-rose-800">
              {uploadError}
            </div>
          )}
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full rounded-3xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="rounded-xl bg-rose-100 px-4 py-3 text-rose-900 shadow-sm">{error}</div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-700">No orders have been placed yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Order #{order._id.slice(-6)}</h2>
                  <p className="text-sm text-slate-600">From {order.user?.name || "Unknown"} ({order.user?.email})</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                    Status
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className="rounded-3xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {order.orderItems.map((item) => (
                  <div key={item.product._id} className="rounded-3xl border border-slate-200 p-4">
                    <h3 className="font-semibold text-slate-900">{item.product.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">Qty: {item.quantity}</p>
                    <p className="mt-2 text-sm text-slate-700">Price: ₹{item.product.price.toFixed(2)}</p>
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

export default AdminDashboard;
