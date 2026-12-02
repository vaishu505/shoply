
import { useEffect, useState } from "react";
import { Search, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import "./Products.css";
import { useCart } from "../CartContext";
import { useSearch } from "../SearchContext";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { toggleWishlist, isWishlisted } = useCart();
  const { search, setSearch } = useSearch();

  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return <h2 className="loading">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (
    <section className="products-section" id="products-section">
      <div className="section-heading">
        <p>OUR COLLECTION</p>
        <h2>Featured Products</h2>
        <span>Explore our handpicked collection.</span>
      </div>

      <div className="product-controls">
        <div className="product-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "all" ? "All Categories" : item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <button
                className={`wishlist-button ${
                  isWishlisted(product.id) ? "active" : ""
                }`}
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
              >
                <Heart
                  size={20}
                  fill={
                    isWishlisted(product.id) ? "currentColor" : "none"
                  }
                />
              </button>

              <div className="product-image">
                <img src={product.image} alt={product.title} />
              </div>

              <div className="product-info">
                <p className="product-category">{product.category}</p>

                <h3>{product.title}</h3>

                <div className="product-bottom">
                  <span className="product-price">
                    ${product.price.toFixed(2)}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                    className="product-button"
                  >
                    View Product
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-products">
            No products found. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}

export default Products;
