import products from "../../Data/products";
import CustomProductCard from "../CustomProductCard/CustomProductCard";
import "./CustomMarketplace.css";

export default function CustomMarketplace() {
  const originalDesigns = products.filter(
    (product) => product.collection === "original-designs",
  );

  const travelEssentials = products.filter(
    (product) => product.collection === "pet-travel-essentials",
  );

  return (
    <section className="custom-marketplace">
      <div className="custom-marketplace-section">
        <div className="custom-marketplace-grid">
          {travelEssentials.slice(0, 4).map((product) => (
            <CustomProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="custom-marketplace-section">
        <div className="seperator" style={{ marginTop: "-18px" }}>
          Original Designs
        </div>
        <div
          className="home-mobile-separators home-mobile-separator-hoot"
          style={{ marginTop: "-24px" }}
        >
          Original designs
        </div>
        <div className="custom-marketplace-grid">
          {originalDesigns.slice(0, 4).map((product) => (
            <CustomProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
