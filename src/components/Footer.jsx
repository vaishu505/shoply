
import { ShoppingBag, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <ShoppingBag size={25} />
            <span>Shoply</span>
          </Link>

          <p>
            Discover quality products at great prices.
            Your favorite shopping destination.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/">Products</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        <div className="footer-links">
          <h3>Customer Service</h3>
          <Link to="/cart">My Cart</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-contact">
          <h3>Stay Connected</h3>
          <p>
            <Mail size={17} />
            hello@shoply.demo
          </p>
          <p>Thank you for shopping with Shoply!</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Shoply. All rights reserved.</p>
        <p>Made with ❤️ for a better shopping experience.</p>
      </div>
    </footer>
  );
}

export default Footer;
