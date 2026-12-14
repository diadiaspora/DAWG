import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useStoreCart } from "../../context/StoreCartContext";
import products from "../../data/products";
import "./CustomProductDetail.css";

export default function CustomProductDetail() {
  const { productId } = useParams();
  const { addToCart } = useStoreCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => String(item.id) === String(productId),
  );

  if (!product) {
    return (
      <div className="custom-product-not-found">
        <h2>Product not found</h2>
        <Link to="/marketplace">Return to Marketplace</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  return (
    <section className="custom-product-detail">
      <div className="custom-product-detail-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="custom-product-placeholder">
            <span>DAWG</span>
            <p>Product Image</p>
          </div>
        )}
      </div>

      <div className="custom-product-detail-info">
        <p className="custom-product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="custom-product-detail-price">
          ${product.price.toFixed(2)}
        </p>

        <p className="custom-product-description">
          {product.description || "More details coming soon."}
        </p>

        <div className="custom-product-detail-quantity">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="custom-detail-add-cart"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        <Link to="/marketplace" className="custom-back-to-marketplace">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
