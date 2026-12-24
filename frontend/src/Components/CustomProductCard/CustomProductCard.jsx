import { Link } from "react-router-dom";
import { useState } from "react";
import { useStoreCart } from "../../context/StoreCartContext";
import "./CustomProductCard.css";

export default function CustomProductCard({ product }) {
  const { addToCart } = useStoreCart();
  const [showAdded, setShowAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowAdded(true);

    setTimeout(() => {
      setShowAdded(false);
    }, 1500);
  };

  return (
    <article className={`custom-product-card ${showAdded ? "show-added" : ""}`}>
      <div className="custom-added-overlay" role="status" aria-live="polite">
        <span className="added-checkmark">✓</span>
        <span>Added to Cart</span>
      </div>

      <Link
        to={`/custom-product/${product.id}`}
        className="custom-product-link"
      >
        <div className="custom-product-image">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="custom-product-placeholder">
              <span>DAWG</span>
              <p>Product Image</p>
            </div>
          )}
        </div>

        <div className="custom-product-info">
          <p className="custom-product-category">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="custom-product-price">${product.price.toFixed(2)}</p>
        </div>
      </Link>

      <button
        type="button"
        className="custom-add-cart"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
    </article>
  );
}
