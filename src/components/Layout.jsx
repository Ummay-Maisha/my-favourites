import { NavLink, Outlet } from "react-router-dom";
export default function Layout() {
  return (
    <div>
      <nav className="navbar">
        <span className="brand">My Favourites</span>
        <div className="links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Favourites</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}