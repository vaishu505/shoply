import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import "./Wishlist.css";

function Wishlist() {
  const {
    wishlist,
    toggleWishlist,
    addToCart,
  } = useCart();

  return (
    <section className="wishlist-page">
      <div className="wishlist-heading">
        <Heart size={28} />
        <h1>My Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <Heart size={50} />
          <h2>Your wishlist is empty</h2>
          <p>Save products you love and find them here.</p>

          <Link to="/" className="wishlist-shop-button">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((product) => (
            <div className="wishlist-card" key={product.id}>
              <img src={product.image} alt={product.title} />

              <h3>{product.title}</h3>
              <p className="wishlist-price">
                ${product.price.toFixed(2)}
              </p>

              <div className="wishlist-actions">
                <button
                  onClick={() => addToCart(product)}
                  className="wishlist-add-button"
                >
                  <ShoppingBag size={17} />
                  Add to Cart
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="wishlist-remove-button"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;