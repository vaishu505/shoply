
import { useState } from "react";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Package,
} from "lucide-react";

import "./Navbar.css";
import { useCart } from "../CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useSearch } from "../SearchContext";

function Navbar() {
  const { search, setSearch } = useSearch();
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSearch(event) {
  setSearch(event.target.value);

  if (window.location.pathname !== "/") {
    navigate("/");
  }

  setTimeout(() => {
    document.getElementById("products-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);
}

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <ShoppingBag size={26} />
          <span>Shoply</span>
        </Link>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>

          <Link to="/wishlist" onClick={closeMenu}>
            ❤️ Wishlist
          </Link>

          <Link to="/#products-section" onClick={closeMenu}>
            Products
          </Link>

          <Link to="/orders" onClick={closeMenu}>
            <Package size={17} />
            My Orders
          </Link>

          <Link to="/about" onClick={closeMenu}>About</Link>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={handleSearch}
          />
        </div>

        <Link to="/cart" className="cart-button" onClick={closeMenu}>
          <ShoppingBag size={22} />
          <span>Cart ({cartCount})</span>
        </Link>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
