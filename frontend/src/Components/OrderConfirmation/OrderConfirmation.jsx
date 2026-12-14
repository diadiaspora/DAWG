import { Link, useLocation } from "react-router-dom";
import "./OrderConfirmation.css";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <section className="order-confirmation">
        <h1>No order information found</h1>
        <p>Please return to the marketplace to continue shopping.</p>
        <Link to="/marketplace">Return to Marketplace</Link>
      </section>
    );
  }

  return (
    <section className="order-confirmation">
      <div className="order-confirmation-content">
        <div className="order-confirmation-icon">✓</div>

        <p className="order-confirmation-label">DAWG MARKETPLACE</p>

        <h1>Thank You for Your Order!</h1>

        <p className="order-confirmation-message">
          Your order has been received successfully.
        </p>

        <div className="order-confirmation-number">
          <span>Order Number</span>
          <strong>{order.orderNumber}</strong>
        </div>

        <div className="order-confirmation-details">
          <h2>Order Summary</h2>

          {order.items.map((item) => (
            <div className="confirmation-item" key={item.productId}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}

          <div className="confirmation-total">
            <span>Subtotal</span>
            <strong>${order.subtotal.toFixed(2)}</strong>
          </div>
        </div>

        <p className="order-confirmation-status">
          Order Status: {order.status}
        </p>

        <Link to="/marketplace" className="order-confirmation-button">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
