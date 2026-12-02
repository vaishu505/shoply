
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import "./Orders.css";

function Orders() {
  const { orders } = useCart();

  return (
    <section className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="orders-empty">
          <h2>No orders yet</h2>
          <p>Your completed demo orders will appear here.</p>

          <Link to="/" className="orders-shop-button">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {[...orders].reverse().map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-card-header">
                <div>
                  <h2>Order #{order.id}</h2>
                  <p>
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>

                <span className="order-status">
                  Demo Order
                </span>
              </div>

              <div className="order-card-items">
                {order.items.map((item) => (
                  <div
                    className="order-item"
                    key={item.id}
                  >
                    <span>
                      {item.title} × {item.quantity}
                    </span>

                    <span>
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-card-total">
                <span>Total</span>
                <strong>${order.total.toFixed(2)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
