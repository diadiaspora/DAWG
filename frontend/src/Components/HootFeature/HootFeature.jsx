import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegComment, FaComment } from "react-icons/fa";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import * as hootService from "../../services/hootService";
import CommentForm from "../CommentForm/CommentForm";
import CommentTree from "../CommentTree/CommentTree";
import CommentThread from "../CommentThread/CommentThread";
import HootForm from "../HootForm/HootForm";
import "./HootFeature.css";
import LinkifyText from "../LinkifyText/LinkifyText";

export default function HootFeature(props) {
  const [featuredHoot, setFeaturedHoot] = useState(null);
  const [hover, setHover] = useState(false);

  const navigate = useNavigate();

  const hoot = featuredHoot || {
    author: {
      username: "Anonymous",
      avatar: "https://i.ibb.co/5x5Td7ks/av-1.png",
    },
    _id: "placeholder",
    title: "No featured posts yet",
    text: "",
    gifUrl: null,
    likes: [],
    comments: [],
    createdAt: new Date(),
  };

  useEffect(() => {
    async function fetchFeatured() {
      if (props.hoots && props.hoots.length > 0) {
        const randomIndex = Math.floor(Math.random() * props.hoots.length);
        const randomHoot = props.hoots[randomIndex];

        try {
          const detailedHoot = await hootService.show(randomHoot._id);
          setFeaturedHoot(detailedHoot);
        } catch (err) {
          console.error("Failed to fetch full hoot details", err);
        }
      }
    }

    fetchFeatured();
  }, [props.hoots]);

  const handleAddComment = async (commentFormData) => {
    try {
      await hootService.comment(featuredHoot._id, commentFormData);

      const updatedHoot = await hootService.show(featuredHoot._id);
      setFeaturedHoot(updatedHoot);
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };

  if (!featuredHoot) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h4>No featured posts yet</h4>
        <p>Once users create hoots, a featured post will appear here.</p>
      </div>
    );
  }

  const nestedComments = featuredHoot.comments
    ? CommentTree(featuredHoot.comments)
    : [];

  return (
    <div className="hoot-feature">
      <div className="feature-card">
        <div className="left">
          <div className="style">
            <div key={featuredHoot._id} className="featcard">
              <header
                style={{
                  marginBottom: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                {/* Author: avatar and name on the left */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <img
                    src={
                      featuredHoot.author?.avatar ||
                      "https://i.ibb.co/5x5Td7ks/av-1.png"
                    }
                    alt="Author avatar"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "1px solid #d3d3d3",
                    }}
                  />

                  <p
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "#000000",
                      marginLeft: "6px",
                      marginTop: "0px",
                      marginBottom: "0px",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    <strong>
                      {featuredHoot.author?.username
                        ? featuredHoot.author.username.charAt(0).toUpperCase() +
                          featuredHoot.author.username.slice(1)
                        : "Anonymous"}
                    </strong>
                  </p>
                </div>

                {/* Date: aligned to the right */}
                <p
                  style={{
                    fontWeight: "bold",
                    fontSize: "18px",
                    color: "#000000",
                    margin: 0,
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  {new Date(featuredHoot.createdAt).toLocaleDateString(
                    "en-US",
                    {
                      month: "short",
                      day: "numeric",
                    },
                  )}
                </p>
              </header>

              <Link
                to={`/hoots/${featuredHoot._id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div
                  className="hoot-content"
                  style={{
                    height: featuredHoot.gifUrl ? "200px" : "276px",
                  }}
                >
                  <h2
                    style={{
                      fontWeight: "bold",
                      fontSize: "16px",
                      color: "#000000",

                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    {featuredHoot.title}
                  </h2>

                  <p
                    style={{
                      fontWeight: "500",
                      fontSize: "14px",
                      color: "#000000",
whiteSpace: "pre-wrap",
                      fontFamily: "Manrope, sans-serif",
                      margin: 0,
                      marginTop: "8px",
                      lineHeight: "1.5em",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: featuredHoot.gifUrl ? 7 : 10,
                      maxHeight: featuredHoot.gifUrl ? "11em" : "15em",
                    }}
                  >
                    {featuredHoot.text}
                  </p>
                </div>
              </Link>

              {featuredHoot.gifUrl && (
                <img
                  src={featuredHoot.gifUrl}
                  alt="GIF"
                  style={{
                    width: "100%",
                    height: "400px",
                    objectFit: "cover",
                    borderRadius: "20px",
                    marginTop: "8px",
                  }}
                />
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginTop: "12px",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "16px",
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  {(props.user &&
                    featuredHoot.likes.includes(props.user._id)) ||
                  (featuredHoot.guestLikes || []).includes(
                    localStorage.getItem("dawgGuestId"),
                  ) ? (
                    <FaHeart
                      style={{
                        color: "red",
                        cursor: props.user ? "pointer" : "default",
                      }}
                      onClick={async () => {
                        if (!props.user) return;

                        const updated = await hootService.unlikeHoot(
                          featuredHoot._id,
                        );

                        setFeaturedHoot(updated);
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      style={{ cursor: "pointer" }}
                      onClick={async () => {
                        const updated = await hootService.likeHoot(
                          featuredHoot._id,
                        );

                        setFeaturedHoot(updated);
                      }}
                    />
                  )}

                  <span
                    style={{
                      fontSize: "16px",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    {featuredHoot.likes.length +
                      (featuredHoot.guestLikes?.length || 0)}
                  </span>
                </div>

                <div style={{ marginLeft: "12px" }}>
                  <Link
                    to={`/hoots/${featuredHoot._id}`}
                    className="comment-link"
                  >
                    <FaRegComment className="icon default" />
                    <FaComment className="icon hover" />
                  </Link>

                  <span
                    style={{
                      marginLeft: "6px",
                      fontSize: "16px",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    {featuredHoot.comments.length}
                  </span>
                </div>
              </div>

              <CommentForm
                handleAddComment={handleAddComment}
                parentId={null}
              />

              <div style={{ marginTop: "16px" }}>
                {nestedComments.length > 0 ? (
                  nestedComments
                    .slice(0, 2)
                    .map((comment) => (
                      <CommentThread
                        key={comment._id}
                        comment={comment}
                        handleAddComment={handleAddComment}
                        hootId={featuredHoot._id}
                        user={props.user}
                      />
                    ))
                ) : (
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#888",
                      fontStyle: "italic",
                    }}
                  >
                    No comments yet.
                  </p>
                )}
              </div>
            </div>
          </div>
          <div>
            <button className="view-all-posts">View All Posts</button>
          </div>
        </div>
        <div>
          <div
            className="flightdeals"
            style={{
              borderRadius: "50px",
              padding: "0px",
              width: "310px",
              marginLeft: "12px",
            }}
          >
            <HootForm handleAddHoot={props.handleAddHoot} />
          </div>
          <div
            style={{
              backgroundColor: "transparent",
              borderRadius: "50px",
              width: "310px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "270px",
              marginTop: "0px",
              padding: "0px",
            }}
          >
            <div
              className="widget"
              style={{
                width: "300px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "0 auto",
              }}
              ref={(element) => {
                if (element && !element.dataset.initialized) {
                  element.dataset.initialized = "true";

                  element.innerHTML = `
        <ins
          class="klk-aff-widget"
          data-wid="93395"
          data-bgtype="Hotel"
          data-adid="1643258"
          data-lang="en-BS"
          data-prod="banner"
          data-width="300"
          data-height="250"
        >
          <a href="//www.klook.com/?aid=">Klook.com</a>
        </ins>
      `;

                  const script = document.createElement("script");
                  script.type = "text/javascript";
                  script.async = true;
                  script.src =
                    "https://affiliate.klook.com/widget/fetch-iframe-init.js";

                  element.appendChild(script);
                }
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
