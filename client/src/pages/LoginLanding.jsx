import { useNavigate } from "react-router-dom";

const LoginLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-semibold text-slate-900">Choose your login</h1>
      <p className="mt-3 text-slate-600">Select the correct login portal for your account.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => navigate("/login/user")}
          className="rounded-3xl bg-cyan-600 px-6 py-5 text-left text-white shadow transition hover:bg-cyan-500"
        >
          <span className="block text-lg font-semibold">User Login</span>
          <span className="mt-2 block text-sm text-cyan-100">Buy products and manage your cart.</span>
        </button>
        <button
          type="button"
          onClick={() => navigate("/login/admin")}
          className="rounded-3xl bg-slate-900 px-6 py-5 text-left text-white shadow transition hover:bg-slate-700"
        >
          <span className="block text-lg font-semibold">Admin Login</span>
          <span className="mt-2 block text-sm text-slate-100">Manage inventory, orders, and products.</span>
        </button>
      </div>
    </div>
  );
};

export default LoginLanding;
