import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function DefaultLayout() {
  const navigate = useNavigate();
  const handleActive = ({ isActive }) => (isActive ? "active" : "");
  return (
    <>
      <header>
        <NavLink className={handleActive} to="/" end>
          Home
        </NavLink>
        <NavLink className={handleActive} to="/products" end>
          Products
        </NavLink>
        <NavLink className={handleActive} to="/cart" end>
          Cart
        </NavLink>
        <button onClick={() => navigate("/login", { replace: true })}>
          Sign In
        </button>
        <button onClick={() => navigate(-1)}>Go back</button>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
