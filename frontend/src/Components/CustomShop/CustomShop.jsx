import products from "../../Data/products";
import CustomProductCard from "../CustomProductCard/CustomProductCard";
import "./CustomShop.css";

export default function CustomShop() {
  return (
    <section className="custom-shop">
      <div className="custom-shop-header">
        <h2>Shop for Your Dawg</h2>
        <p>Explore all our travel essentials for you and your best friend.</p>
      </div>

      <div className="custom-shop-grid">
        {products.map((product) => (
          <CustomProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
