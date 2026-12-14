import { useEffect, useState } from "react";
import * as orderService from "../../services/orderService";
import "./OrderDashboard.css";

const statuses = ["pending", "paid", "shipped", "delivered", "cancelled"];

export default function OrderDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setError("");
      const response = await orderService.getAll();
      setOrders(response.orders || []);
    } catch (err) {
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      setError("");
      const response = await orderService.updateStatus(orderId, status);

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          (order._id || order.id) === orderId ? response.order : order,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to update order status.");
    }
  };

  if (loading) {
    return <p className="order-dashboard-message">Loading orders...</p>;
  }

  return (
    <main className="order-dashboard">
      <div className="order-dashboard-header">
        <div>
          <h1>Order Dashboard</h1>
          <p>Manage DAWG customer orders.</p>
        </div>

        <button onClick={loadOrders} className="order-refresh-button">
          Refresh Orders
        </button>
      </div>

      {error && <p className="order-dashboard-error">{error}</p>}

      <div className="order-dashboard-summary">
        <div className="order-summary-card">
          <span>Total Orders</span>
          <strong>{orders.length}</strong>
        </div>

        <div className="order-summary-card">
          <span>Pending Orders</span>
          <strong>
            {orders.filter((order) => order.status === "pending").length}
          </strong>
        </div>

        <div className="order-summary-card">
          <span>Shipped Orders</span>
          <strong>
            {orders.filter((order) => order.status === "shipped").length}
          </strong>
        </div>
      </div>

      {orders.length === 0 ? (
        <p className="order-dashboard-message">No orders found.</p>
      ) : (
        <div className="order-dashboard-list">
          {orders.map((order) => (
            <article className="admin-order-card" key={order._id || order.id}>
              <div className="admin-order-top">
                <div>
                  <h2>{order.orderNumber}</h2>
                  <span>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : ""}
                  </span>
                </div>

                <select
                  value={order.status}
                  onChange={(event) =>
                    handleStatusChange(
                      order._id || order.id,
                      event.target.value,
                    )
                  }
                  aria-label={`Update status for ${order.orderNumber}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="admin-order-customer">
                <strong>{order.customer?.name}</strong>
                <span>{order.customer?.email}</span>
                <span>
                  {order.shippingAddress?.address},{" "}
                  {order.shippingAddress?.city},{" "}
                  {order.shippingAddress?.country}
                </span>
              </div>

              <div className="admin-order-items">
                {order.items?.map((item, index) => (
                  <div key={`${item.productId}-${index}`}>
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="admin-order-total">
                <span>Order Subtotal</span>
                <strong>${Number(order.subtotal).toFixed(2)}</strong>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
