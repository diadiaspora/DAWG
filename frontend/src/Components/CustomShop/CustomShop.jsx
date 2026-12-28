import products from "../../Data/products";
import CustomProductCard from "../CustomProductCard/CustomProductCard";
import "./CustomShop.css";

export default function CustomShop() {
  const originalDesigns = products.filter(
    (product) => product.collection === "original-designs",
  );

  const travelEssentials = products.filter(
    (product) => product.collection === "pet-travel-essentials",
  );

  return (
    <section className="custom-shop">
      {/* <div className="custom-shop-header">
        <h2>Shop for Your Dawg</h2>
        <p>Explore all our travel essentials for you and your best friend.</p>
      </div> */}

      <div className="custom-shop-section">
        <div className="seperator">Dawg Original Designs</div>
        <div className="home-mobile-separator home-mobile-separator-hoot">
          Dawg Original Designs
        </div>

        <div className="custom-shop-grid">
          {originalDesigns.map((product) => (
            <CustomProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="custom-shop-section">
        <div className="seperator">
          Pet Travel Essentials
        </div>
        <div className="home-mobile-separator home-mobile-separator-hoot">
         Pet Travel Essentials
        </div>

        <div className="custom-shop-grid">
          {travelEssentials.map((product) => (
            <CustomProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
