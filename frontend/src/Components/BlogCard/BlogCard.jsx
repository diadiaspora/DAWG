import { Link } from "react-router-dom";
import "./BlogCard.css";

export default function BlogCard({ blog }) {
  return (
    <div className="cardi">
      <img
        src={blog.thumbnail}
        alt={blog.title}
        style={{
          width: "100%",
          borderRadius: "25px",
        }}
      />
      <div style={{ marginLeft: "0px", marginRight: "0px" }}>
        <h2
          style={{
            fontSize: "18px",
            textAlign: "left",
            marginTop: "6px",
            fontWeight: "bold",

            color: "#000000",

            fontFamily: "Manrope, sans-serif",
          }}
          className="truncate-title"
        >
          {blog.title}
        </h2>
        <p
          className="truncate-text"
          style={{
            fontSize: "16px",
            textAlign: "justify",
            marginTop: "6px",
            fontWeight: "500",
            fontSize: "14px",
            color: "#000000",

            fontFamily: "Manrope, sans-serif",
          }}
        >
          {blog.excerpt}
        </p>
        <div
          style={{
            fontSize: "16px",
            textAlign: "right",
            marginTop: "6px",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "800",
          }}
        >
          <Link
            to={`/articles/${blog.id}`}
            style={{
              color: "#1E3769",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#197F97")}
            onMouseLeave={(e) => (e.target.style.color = "#1E3769")}
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
}
