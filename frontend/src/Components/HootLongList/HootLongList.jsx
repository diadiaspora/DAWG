import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegComment, FaComment } from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import "./HootLongList.css";
import * as hootService from "../../services/hootService";

export default function HootLongList(props) {
  const [displayedHoots, setDisplayedHoots] = useState([]);
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handlePostClick = () => {
    if (props.user) {
      navigate("/newhoot");
    } else {
      navigate("/signup");
    }
  };

  useEffect(() => {
    if (props.hoots && props.hoots.length > 0) {
      setDisplayedHoots(props.hoots.slice(0, 10));
    }
  }, [props.hoots]);



  return (
    <div className="hootmargin" style={{ marginRight: "0px" }}>
      <div className="visible">
        <div className="hoot-scroll-container">
          {displayedHoots.map((hoot) => (
            <div
              key={hoot._id}
              style={{
                borderStyle: "solid",
                borderColor: "#d3d3d3",
                backgroundColor: "#ffffff",
                borderWidth: "1px",
                borderRadius: "25px",
                height: "500px",
                minWidth: "320px",
                maxWidth: "320px",
                width: "320px",
                paddingLeft: "12px",
                paddingRight: "12px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                marginRight: "7px",
                boxShadow: "1px 2px 20px rgba(129, 129, 129, 0.2)",

                paddingTop: "24px",
                paddingBottom: "24px",
                marginBottom: "-12px",
              }}
            >
              <header style={{ marginBottom: "8px", width: "100%" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  {/* Avatar and username — far left */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <img
                      src={
                        hoot.author?.avatar ||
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

                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: "16px",
                        color: "#000000",
                        fontFamily: "Manrope, sans-serif",
                      }}
                    >
                      <strong>
                        {hoot.author?.username
                          ? hoot.author.username.charAt(0).toUpperCase() +
                            hoot.author.username.slice(1)
                          : "Anonymous"}
                      </strong>
                    </div>
                  </div>

                  {/* Date — far right */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      fontWeight: "bold",
                      fontSize: "16px",
                      color: "#000000",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    <p>
                      {new Date(hoot.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </p>

                    <p>
                      {new Date(hoot.createdAt).toLocaleDateString("en-US", {
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </header>
              <Link to={`/hoots/${hoot._id}`} className="hoot-card-link">
                <div className="hoot-card-text">
                  <h2>{hoot.title}</h2>
                  <p
                    style={{
                      fontWeight: "500",
                      fontSize: "14px",
                      color: "#000000",
                      fontFamily: "Manrope, sans-serif",
                      margin: 0,
                      lineHeight: "1.5em",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: 4,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {hoot.text}
                  </p>
                </div>
              </Link>

              {hoot.gifUrl && (
                <img
                  src={hoot.gifUrl}
                  alt="GIF"
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    borderRadius: "25px",
                    marginBottom: "0px",
                  }}
                />
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  flexShrink: 0,
                  marginTop: "0px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  {(props.user && hoot.likes.includes(props.user._id)) ||
                  (hoot.guestLikes || []).includes(
                    localStorage.getItem("dawgGuestId"),
                  ) ? (
                    <FaHeart
                      style={{
                        color: "red",
                        cursor: props.user ? "pointer" : "default",
                      }}
                      onClick={async () => {
                        if (!props.user) return;

                        const updated = await hootService.unlikeHoot(hoot._id);
                        setDisplayedHoots((prev) =>
                          prev.map((h) =>
                            h._id === updated._id ? updated : h,
                          ),
                        );
                      }}
                    />
                  ) : (
                    <FaRegHeart
                      style={{ cursor: "pointer" }}
                      onClick={async () => {
                        const updated = await hootService.likeHoot(hoot._id);
                        setDisplayedHoots((prev) =>
                          prev.map((h) =>
                            h._id === updated._id ? updated : h,
                          ),
                        );
                      }}
                    />
                  )}
                  <span>
                    {hoot.likes.length + (hoot.guestLikes?.length || 0)}
                  </span>
                </div>
                <div style={{ marginLeft: "12px" }}>
                  <Link to={`/hoots/${hoot._id}`} className="comment-link">
                    <FaRegComment className="icon default" />
                    <FaComment className="icon hover" />
                  </Link>
                </div>
                <span style={{ marginLeft: "4px" }}>
                  {hoot.comments.length}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
