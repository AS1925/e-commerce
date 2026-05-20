import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { user, login, loading } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/account" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      await login(email, password);
      navigate("/account");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">User Login</h1>
      <p className="mt-2 text-slate-600">Use your email and password to continue shopping.</p>

      {error && <div className="mt-4 rounded-xl bg-rose-100 px-4 py-3 text-rose-900">{error}</div>}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
            required
          />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-3xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>
      </form>
      <div className="mt-4 text-center text-sm text-slate-600">
        Don't have an account? <button onClick={() => navigate('/register')} className="font-semibold text-cyan-600">Sign up</button>
      </div>
    </div>
  );
};

export default Login;
