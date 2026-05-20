import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Account = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-600">My account</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Welcome, {user?.name || "Customer"}
            </h1>
            <p className="mt-2 text-slate-600">
              Manage your shopping activity, cart, and order history from your profile.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">{user?.email}</p>
            <p className="mt-1 capitalize">{user?.role || "user"} account</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Link to="/cart" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <h2 className="text-lg font-semibold text-slate-900">Cart</h2>
          <p className="mt-2 text-sm text-slate-600">Review products you saved and continue checkout.</p>
        </Link>
        <Link to="/orders" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <h2 className="text-lg font-semibold text-slate-900">Orders</h2>
          <p className="mt-2 text-sm text-slate-600">Track pending, completed, delivered, and cancelled orders.</p>
        </Link>
        <Link to="/" className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
          <h2 className="text-lg font-semibold text-slate-900">Catalog</h2>
          <p className="mt-2 text-sm text-slate-600">Browse laptops, mobiles, audio, wearables, and accessories.</p>
        </Link>
      </section>
    </div>
  );
};

export default Account;
