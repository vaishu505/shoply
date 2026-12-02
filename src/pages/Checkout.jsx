
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import toast from "react-hot-toast";
import "./Checkout.css";

function Checkout() {
  const { cart, placeOrder } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setCustomer((currentCustomer) => ({
      ...currentCustomer,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const order = placeOrder(customer);

    if (order) {
      toast.success("Order placed successfully!");
      navigate("/order-success", {
        state: { order },
      });
    }
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-page">
        <h1>Your cart is empty</h1>
        <p>Add some products before checkout.</p>

        <Link to="/" className="checkout-back-button">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >
          <h2>Shipping Details</h2>

          <label>
            Full Name
            <input
              type="text"
              name="name"
              value={customer.name}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={customer.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </label>

          <label>
            Address
            <input
              type="text"
              name="address"
              value={customer.address}
              onChange={handleChange}
              required
              placeholder="House number and street"
            />
          </label>

          <div className="checkout-input-row">
            <label>
              City
              <input
                type="text"
                name="city"
                value={customer.city}
                onChange={handleChange}
                required
                placeholder="Your city"
              />
            </label>

            <label>
              Postal Code
              <input
                type="text"
                name="postalCode"
                value={customer.postalCode}
                onChange={handleChange}
                required
                placeholder="Postal code"
              />
            </label>
          </div>

          <button
            type="submit"
            className="place-order-button"
          >
            Place Order
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-summary-item" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <p className="checkout-demo-note">
            Demo checkout — no real payment will be charged.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
