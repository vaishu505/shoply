
import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import "./OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className="order-success-page">
        <h2>No order details found.</h2>
        <Link to="/">Continue Shopping</Link>
      </section>
    );
  }

  return (
    <section className="order-success-page">
      <div className="success-card">
        <CheckCircle size={64} className="success-icon" />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with Shoply.
        </p>

        <div className="order-details">
          <p>
            <strong>Order ID:</strong> {order.id}
          </p>

          <p>
            <strong>Total:</strong> ${order.total.toFixed(2)}
          </p>

          <p>
            <strong>Name:</strong> {order.customer.name}
          </p>
        </div>

        <Link to="/" className="continue-shopping-button">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}

export default OrderSuccess;
