import { NavLink, useNavigate } from "react-router-dom";
import "./Navigation.css";

export default function Navigation() {
  const navigate = useNavigate();

  const goRandom = () => {
    const pages = ["/", "/about", "/contact"];
    const randomPath = pages[Math.floor(Math.random() * pages.length)];
    navigate(randomPath);
  };

  return (
    <nav className="nav">
      <div className="nav_inner">
        <div className="nav_links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav_link active" : "nav_link")}
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) => (isActive ? "nav_link active" : "nav_link")}
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "nav_link active" : "nav_link")}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "nav_link active" : "nav_link")}
          >
            Contact
          </NavLink>
        </div>

        <button className="nav_btn" onClick={goRandom}>
          Tilfældig side (useNavigate)
        </button>
      </div>
    </nav>
  );
}