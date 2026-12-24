import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Feature.css";

export default function Feature() {
  const widgetRef = useRef(null);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return;

    container.innerHTML = "";

    const script = document.createElement("script");
    script.async = true;
    script.src =
      "https://tpwidg.com/content?currency=usd&trs=614678&shmarker=639991&target_host=www.aviasales.com%2Fsearch&locale=en&limit=9&powered_by=true&width=310&primary=%2357b6cc&promo_id=4044&campaign_id=100";
    script.charset = "utf-8";

    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <section className="feature">
      
      <div className="feature-image">
        <Link to="/plans" className="start-planning">
          Start Planning
        </Link>{" "}
      </div>

      <div className="feature-widget" ref={widgetRef}></div>
    </section>
  );
}
