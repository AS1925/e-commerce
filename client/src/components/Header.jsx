import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login/user");
  };

  return (
    <header className="bg-slate-900 text-white shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-2xl font-semibold text-cyan-300">
          ThiraNex Shop
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
            Home
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
            Cart
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
            Orders
          </NavLink>
          {user?.role === "admin" && (
            <NavLink to="/admin" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
              Admin
            </NavLink>
          )}
          {user && (
            <NavLink to={user.role === "admin" ? "/admin" : "/account"} className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
              {user.role === "admin" ? "Dashboard" : "Account"}
            </NavLink>
          )}
          {!user ? (
            <>
              <NavLink to="/login/user" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
                User Login
              </NavLink>
              <NavLink to="/login/admin" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
                Admin Login
              </NavLink>
              <NavLink to="/register" className={({ isActive }) => isActive ? "text-cyan-300" : "hover:text-cyan-200"}>
                Register
              </NavLink>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="rounded bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
