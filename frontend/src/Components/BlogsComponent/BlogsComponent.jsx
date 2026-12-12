import react, { useState, useEffect } from "react";

import { blogPosts } from "../../Data/blogs.jsx";
import BlogCard from "../../Components/BlogCard/BlogCard.jsx";
import { Link } from "react-router-dom";
import "./BlogsComponent.css";

export default function BlogsComponent() {
  const [hover, setHover] = useState(false);
  const [shuffledBlogs, setShuffledBlogs] = useState([]);

  useEffect(() => {
    const shuffled = [...blogPosts].sort(() => 0.5 - Math.random());

    setShuffledBlogs(shuffled);
  }, []);



  return (
    <>
      <div className="blogs-component-container">


        <div className="blog-scroll-container">
          <div
            style={{
              display: "flex",
              gap: "16px",
              minWidth: `${Math.max(shuffledBlogs.length * 280, 1012)}px`,
            }}
          >
            {shuffledBlogs.map((post) => (
              <Link
                key={post.id}
                to={`/articles/${post.id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  flexShrink: 0,
                }}
              >
                <BlogCard blog={post} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
