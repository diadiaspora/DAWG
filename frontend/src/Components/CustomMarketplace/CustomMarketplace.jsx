import products from "../../Data/products";
import CustomProductCard from "../CustomProductCard/CustomProductCard";
import "./CustomMarketplace.css";

export default function CustomMarketplace() {
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="custom-marketplace">
      {/* <div className="custom-marketplace-header">
        <div>
          <h2>Shop for Your Dawg</h2>
          <p>Travel essentials for you and your best friend.</p>
        </div>
      </div> */}

      <div className="custom-marketplace-grid">
        {featuredProducts.map((product) => (
          <CustomProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
