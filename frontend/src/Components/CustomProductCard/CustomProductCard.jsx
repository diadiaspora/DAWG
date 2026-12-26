import { Link } from "react-router-dom";


import "./CustomProductCard.css";

export default function CustomProductCard({ product }) {




  return (
    <article className="custom-product-card">
      {/* <div className="custom-added-overlay" role="status" aria-live="polite">
        <span className="added-checkmark">✓</span>
        <span>Added to Cart</span>
      </div> */}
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
      <Link to={`/custom-product/${product.id}`} className="custom-add-cart">
        View Details
      </Link>
    </article>
  );
}
