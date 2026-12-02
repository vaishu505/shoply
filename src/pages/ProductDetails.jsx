
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import "./ProductDetails.css";
import toast from "react-hot-toast";

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Product not found");
                }

                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Unable to load this product.");
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <h2 className="details-loading">Loading product...</h2>;
    }

    if (error || !product) {
        return <h2 className="details-error">{error || "Product not found"}</h2>;
    }

    return (
        <section className="product-details">
            <Link to="/" className="back-link">
                <ArrowLeft size={18} />
                Back to Shop
            </Link>

            <div className="details-container">
                <div className="details-image">
                    <img src={product.image} alt={product.title} />
                </div>

                <div className="details-info">
                    <p className="details-category">{product.category}</p>

                    <h1>{product.title}</h1>

                    <p className="details-rating">
                        ⭐ {product.rating.rate} / 5
                        <span> ({product.rating.count} reviews)</span>
                    </p>

                    <h2 className="details-price">
                        ${product.price.toFixed(2)}
                    </h2>

                    <p className="details-description">
                        {product.description}
                    </p>

                    <button
                        className="add-to-cart-button"
                        onClick={() => {
  addToCart(product);
  toast.success("Added to cart!");
}}
                    >
                        <ShoppingCart size={20} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>
    );
}

export default ProductDetails;
