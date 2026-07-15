import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar navbar-dark bg-success px-4">
      <Link
        to="/"
        className="navbar-brand text-white text-decoration-none fs-3"
      >
        🥬 Vegetable Wholesale Shop
      </Link>

      <Link
        to="/cart"
        className="btn btn-light"
      >
        🛒 Cart ({cart.length})
      </Link>
    </nav>
  );
}

export default Navbar;