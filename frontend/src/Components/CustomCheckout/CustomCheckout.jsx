import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStoreCart } from "../../context/StoreCartContext";
import * as orderService from "../../services/orderService";
import "./CustomCheckout.css";

export default function CustomCheckout() {
  const { cartItems, subtotal, clearCart } = useStoreCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    country: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const orderData = {
        customer: {
          name: customer.name,
          email: customer.email,
        },
        shippingAddress: {
          address: customer.address,
          city: customer.city,
          country: customer.country,
        },
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await orderService.create(orderData);

      clearCart();

      navigate("/order-confirmation", {
        state: { order: response.order },
      });
    } catch (err) {
      console.error("Checkout error:", err);
      setError(
        err.message || "We couldn't submit your order. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="custom-checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products before checking out.</p>
        <Link to="/marketplace">Return to Marketplace</Link>
      </section>
    );
  }

  return (
    <section className="custom-checkout">
      <div className="custom-checkout-header">
        <h1>Checkout</h1>
        <p>Complete your information to place your order.</p>
      </div>

      <div className="custom-checkout-layout">
        <form className="custom-checkout-form" onSubmit={handleSubmit}>
          <h2>Customer Information</h2>

          <label htmlFor="checkout-name">Full Name</label>
          <input
            id="checkout-name"
            name="name"
            value={customer.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="checkout-email">Email Address</label>
          <input
            id="checkout-email"
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            required
          />

          <h2>Shipping Information</h2>

          <label htmlFor="checkout-address">Street Address</label>
          <input
            id="checkout-address"
            name="address"
            value={customer.address}
            onChange={handleChange}
            required
          />

          <label htmlFor="checkout-city">City</label>
          <input
            id="checkout-city"
            name="city"
            value={customer.city}
            onChange={handleChange}
            required
          />

          <label htmlFor="checkout-country">Country</label>
          <input
            id="checkout-country"
            name="country"
            value={customer.country}
            onChange={handleChange}
            required
          />

          {error && <p className="custom-checkout-error">{error}</p>}

          <button
            type="submit"
            className="custom-checkout-submit"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Place Order"}
          </button>
        </form>

        <aside className="custom-checkout-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="custom-checkout-item" key={item.id}>
              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <div className="custom-checkout-total">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <p className="custom-checkout-shipping">
            Shipping and taxes calculated separately.
          </p>

          <Link to="/marketplace" className="custom-checkout-back">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
