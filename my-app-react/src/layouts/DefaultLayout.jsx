import { NavLink, Outlet } from "react-router-dom";

export default function DefaultLayout() {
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
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
