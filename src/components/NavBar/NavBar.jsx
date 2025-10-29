import { NavLink } from "react-router-dom";
import CartWidget from "../..//CartWidget";

const NavBar = () => {
  const link = {
    color: "#f1f1f1",
    textDecoration: "none",
    paddingBottom: "4px",
  };

  return (
    <nav style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "0.8rem 2rem", background: "#1c1c1c", color: "#f1f1f1",
      fontFamily: "Arial, sans-serif", position: "sticky", top: 0, zIndex: 10
    }}>
      <NavLink to="/" style={{ display: "flex", alignItems: "center", gap: ".5rem", color: "#00e0b8", textDecoration: "none" }}>
        <img src="/logo.png" alt="3DStore" style={{ height: 40 }} />
        <span style={{ fontWeight: "bold" }}>3DStore</span>
      </NavLink>

      <ul style={{ listStyle: "none", display: "flex", gap: "1.5rem", margin: 0, padding: 0 }}>
        <li><NavLink to="/" style={link}>Inicio</NavLink></li>
        <li><NavLink to="/category/figuras" style={link}>Figuras</NavLink></li>
        <li><NavLink to="/category/accesorios" style={link}>Accesorios</NavLink></li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
