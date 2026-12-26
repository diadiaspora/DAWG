
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useStoreCart } from "../../context/StoreCartContext";
import products from "../../Data/products";
import "./CustomProductDetail.css";

export default function CustomProductDetail() {
  const { productId } = useParams();
  const { addToCart } = useStoreCart();

  const [quantity, setQuantity] = useState(1);
  const [showAdded, setShowAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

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

  const productImages = product.images?.length
    ? product.images
    : product.image
      ? [product.image]
      : [];

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
    setShowAdded(true);

    setTimeout(() => {
      setShowAdded(false);
    }, 1500);
  };

  return (
    <section
      className={`custom-product-detail ${
        showAdded ? "show-added" : ""
      }`}
    >
      <div
        className="custom-detail-added-overlay"
        role="status"
        aria-live="polite"
      >
        <span className="added-checkmark">✓</span>
        <span>Added to Cart</span>
      </div>

      <div className="custom-product-detail-image">
        {productImages.length > 0 ? (
          <img
            src={productImages[selectedImage] || productImages[0]}
            alt={product.name}
          />
        ) : (
          <div className="custom-product-placeholder">
            <span>DAWG</span>
            <p>Product Image</p>
          </div>
        )}
      </div>

      {productImages.length > 1 && (
        <div className="custom-product-thumbnails">
          {productImages.map((image, index) => (
            <button
              key={index}
              type="button"
              className={`custom-product-thumbnail ${
                selectedImage === index ? "active" : ""
              }`}
              onClick={() => setSelectedImage(index)}
              aria-label={`View product image ${index + 1}`}
              aria-pressed={selectedImage === index}
            >
              <img src={image} alt={`${product.name} view ${index + 1}`} />
            </button>
          ))}
        </div>
      )}

      <div className="custom-product-detail-info">
        <p className="custom-product-category">
          {product.category}
        </p>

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

        <div className="display">
          <Link
            to="/marketplace"
            className="custom-back-to-marketplace"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
