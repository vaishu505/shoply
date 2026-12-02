
import { ArrowRight } from "lucide-react";
import "./Hero.css";

function Hero() {
  function handleShopNow() {
    document.getElementById("products-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">NEW COLLECTION 2026</p>

        <h1>
          Discover Your
          <br />
          <span>Style</span> with Shoply
        </h1>

        <p className="hero-description">
          Explore the latest trends and find your
          favorite products at amazing prices.
        </p>

        <button
          className="shop-now-btn"
          onClick={handleShopNow}
        >
          Shop Now
          <ArrowRight size={18} />
        </button>

        <div className="hero-stats">
          <div>
            <h3>500+</h3>
            <p>Products</p>
          </div>

          <div>
            <h3>1000+</h3>
            <p>Happy Customers</p>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
          alt="Fashion collection in a modern store"
        />
      </div>
    </section>
  );
}

export default Hero;
