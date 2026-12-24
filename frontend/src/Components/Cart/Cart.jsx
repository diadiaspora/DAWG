import { useStoreCart } from "../../context/StoreCartContext";
import { useNavigate } from "react-router-dom";
import { FaCircleMinus, FaCirclePlus } from "react-icons/fa6";
import "./Cart.css";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, subtotal } =
    useStoreCart();

  const navigate = useNavigate();

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(productId, newQuantity);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page" style={{ marginTop: "24px" }}>
        <h2>Your Cart is Empty</h2>
        <button type="button" onClick={() => navigate("/marketplace")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page" style={{ marginTop: "20px" }}>
      <h2>Your Shopping Cart</h2>

      <ul className="nobullets">
        {cartItems.map((item) => (
          <li key={item.id}>
            <div style={{ display: "flex", alignItems: "center" }}>
              {item.image && (
                <div>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "70px",
                      borderRadius: "7px",
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  marginLeft: "12px",
                  width: "140px",
                }}
              >
                <h4>{item.name}</h4>
                {item.category && (
                  <p style={{ fontSize: "14px" }}>{item.category}</p>
                )}
                <p>Price: ${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <div>
                <div>Qty:</div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateQuantity(item.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease quantity of ${item.name}`}
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#1E3769",
                    }}
                  >
                    <FaCircleMinus />
                  </button>

                  <span> {item.quantity} </span>

                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateQuantity(item.id, item.quantity + 1)
                    }
                    aria-label={`Increase quantity of ${item.name}`}
                    style={{
                      backgroundColor: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "#1E3769",
                    }}
                  >
                    <FaCirclePlus />
                  </button>
                </div>

                <button type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3>Subtotal: ${subtotal.toFixed(2)}</h3>

      <button
        type="button"
        onClick={() => navigate("/custom-checkout")}
        className="check-button"
      >
        Proceed to Checkout
      </button>

      <button type="button" onClick={() => navigate("/marketplace")}>
        Continue Shopping
      </button>
    </div>
  );
}
