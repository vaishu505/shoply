
import { ShoppingBag, Truck, ShieldCheck, Heart } from "lucide-react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <p className="about-tag">WELCOME TO SHOPLY</p>
        <h1>Shopping Made <span>Simple.</span></h1>
        <p>
          Discover amazing products, enjoy great prices, and experience
          a better way to shop — all in one place.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <h2>Our Story</h2>
          <p>
            Shoply is a modern online shopping experience built to make
            discovering and exploring products simple and enjoyable.
          </p>
          <p>
            From browsing your favorite products to managing your wishlist
            and orders, we bring everything together in one convenient place.
          </p>
        </div>

        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80"
            alt="Modern shopping store"
          />
        </div>
      </section>

      <section className="about-values">
        <h2>Why Choose Shoply?</h2>
        <p className="about-section-description">
          We focus on making your shopping experience better.
        </p>

        <div className="about-values-grid">
          <div className="about-value-card">
            <ShoppingBag size={34} />
            <h3>Easy Shopping</h3>
            <p>Browse and discover products with ease.</p>
          </div>

          <div className="about-value-card">
            <Truck size={34} />
            <h3>Convenience</h3>
            <p>Keep track of your cart and orders in one place.</p>
          </div>

          <div className="about-value-card">
            <ShieldCheck size={34} />
            <h3>Simple Experience</h3>
            <p>Enjoy a clean and user-friendly shopping experience.</p>
          </div>

          <div className="about-value-card">
            <Heart size={34} />
            <h3>Your Favorites</h3>
            <p>Save products you love to your wishlist.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
