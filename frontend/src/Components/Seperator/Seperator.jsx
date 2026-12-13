import { useEffect, useRef } from "react";
import "./Seperator.css";

export default function Seperator() {
  const widgetRef = useRef(null);

  useEffect(() => {
    if (widgetRef.current) {
      widgetRef.current.innerHTML = `
        <ins
          class="klk-aff-widget"
          data-wid="93395"
          data-bgtype="Hotel"
          data-adid="1643258"
          data-lang="en-BS"
          data-prod="banner"
          data-width="468"
          data-height="60"
        >
          <a href="//www.klook.com/?aid=">Klook.com</a>
        </ins>
      `;

      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://affiliate.klook.com/widget/fetch-iframe-init.js";

      widgetRef.current.appendChild(script);
    }
  }, []);

  return (
    <div className="seperatorz">
      <div style={{ flex: 1, minWidth: 0 }}>
        <button style={{ width: "100%", height: "60px", borderRadius: "50px" }}>
          View All Posts
        </button>
      </div>

      <div
        ref={widgetRef}
        style={{
          borderRadius: "50px",
          overflow: "hidden",
          width: "468px",
          height: "60px",
          flexShrink: 0,
        }}
      ></div>
    </div>
  );
}
