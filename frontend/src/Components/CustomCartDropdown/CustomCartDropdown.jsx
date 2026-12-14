import { useState } from "react";
import { Link } from "react-router-dom";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { useStoreCart } from "../../context/StoreCartContext";
import "./CustomCartDropdown.css";

export default function CustomCartDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const { cartItems, itemCount, subtotal, updateQuantity, removeFromCart } =
    useStoreCart();

  return (
    <div className="custom-cart-wrapper">
      <button
        type="button"
        className="custom-cart-button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open shopping cart"
      >
        <PiShoppingCartSimpleFill />
        {itemCount > 0 && (
          <span className="custom-cart-count">{itemCount}</span>
        )}
      </button>

      {isOpen && (
        <div className="custom-cart-dropdown">
          <div className="custom-cart-heading">
            <h3>Your Cart</h3>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close cart"
            >
              ×
            </button>
          </div>

          {cartItems.length === 0 ? (
            <p className="custom-cart-empty">Your cart is empty.</p>
          ) : (
            <>
              <div className="custom-cart-items">
                {cartItems.map((item) => (
                  <div className="custom-cart-item" key={item.id}>
                    <div className="custom-cart-item-info">
                      <strong>{item.name}</strong>
                      <span>${item.price.toFixed(2)}</span>

                      <div className="custom-cart-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>

                        <button
                          type="button"
                          className="custom-cart-remove"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="custom-cart-subtotal">
                <strong>Subtotal</strong>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <Link
                to="/custom-checkout"
                className="custom-cart-checkout"
                onClick={() => setIsOpen(false)}
              >
                Proceed to Checkout
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
