import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaRegComment, FaComment } from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { FiDownload } from "react-icons/fi";

import * as hootService from "../../services/hootService";
import "./HootVertical.css";

export default function HootVertical({
  hoots = [],
  user,
  limit = 5,
  showLoadMore = true,
  lastHootRef,
}) {
  const [displayedHoots, setDisplayedHoots] = useState(hoots);
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + limit);
  };

  useEffect(() => {
    setDisplayedHoots(hoots);
  }, [hoots]);

const [visibleCount, setVisibleCount] = useState(limit || 5);

const visibleHoots = displayedHoots.slice(0, visibleCount);

  const handleLike = async (hoot) => {
    const likes = hoot.likes || [];
    const guestLikes = hoot.guestLikes || [];
    const guestId = localStorage.getItem("dawgGuestId");

    const alreadyLiked = user
      ? likes.includes(user._id)
      : guestLikes.includes(guestId);

    try {
      if (alreadyLiked) {
        if (!user) return;
        const updated = await hootService.unlikeHoot(hoot._id);

        setDisplayedHoots((prev) =>
          prev.map((h) => (h._id === updated._id ? updated : h)),
        );
      } else {
        const updated = await hootService.likeHoot(hoot._id);

        setDisplayedHoots((prev) =>
          prev.map((h) => (h._id === updated._id ? updated : h)),
        );
      }
    } catch (err) {
      console.error("Failed to update hoot like", err);
    }
  };

  return (
    <section className="hootVertical">
      <div className="hootVerticalFeed">
        {visibleHoots.map((hoot, index) => {
          const likes = hoot.likes || [];
          const guestLikes = hoot.guestLikes || [];
          const guestId = localStorage.getItem("dawgGuestId");

          const isLiked = user
            ? likes.includes(user._id)
            : guestLikes.includes(guestId);

          return (
            <article
              key={hoot._id}
              className="hootVerticalCard"
              ref={index === visibleHoots.length - 1 ? lastHootRef : null}
            >
              <header className="hootVerticalHeader">
                <div className="hootVerticalAuthor">
                  <img
                    src={
                      hoot.author?.avatar ||
                      "https://i.ibb.co/5x5Td7ks/av-1.png"
                    }
                    alt="Author avatar"
                    className="hootVerticalAvatar"
                  />

                  <strong>
                    {hoot.author?.username
                      ? hoot.author.username.charAt(0).toUpperCase() +
                        hoot.author.username.slice(1)
                      : "Anonymous"}
                  </strong>
                </div>

                <div className="hootVerticalDate">
                  <span>
                    {new Date(hoot.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </span>
                  <span>
                    {new Date(hoot.createdAt).toLocaleDateString("en-US", {
                      day: "numeric",
                    })}
                  </span>
                </div>
              </header>

              <Link to={`/hoots/${hoot._id}`} className="hootVerticalTextLink">
                <div className="hootVerticalText">
                  <h2>{hoot.title}</h2>
                  <p style={{ whiteSpace: "pre-wrap" }}>{hoot.text}</p>
                </div>
              </Link>

              {hoot.gifUrl && (
                <Link to={`/hoots/${hoot._id}`}>
                  <img
                    src={hoot.gifUrl}
                    alt="Hoot attachment"
                    className="hootVerticalGif"
                  />
                </Link>
              )}

              <footer className="hootVerticalActions">
                <div className="hootVerticalLike">
                  <button
                    type="button"
                    onClick={() => handleLike(hoot)}
                    aria-label={isLiked ? "Unlike hoot" : "Like hoot"}
                  >
                    {isLiked ? (
                      <FaHeart style={{ color: "red" }} />
                    ) : (
                      <FaRegHeart style={{ color: "#000000" }} />
                    )}
                  </button>

                  <span>{likes.length + guestLikes.length}</span>
                </div>

                <Link
                  to={`/hoots/${hoot._id}`}
                  className="hootVerticalComment"
                  aria-label="View comments"
                >
                  <FaRegComment className="commentDefault" />
                  <FaComment className="commentHover" />
                  <span>{hoot.comments?.length || 0}</span>
                </Link>
              </footer>
            </article>
          );
        })}
      </div>
      <div style={{ marginRight: "16px", marginLeft: "16px" }}>
        {showLoadMore && visibleCount < displayedHoots.length && (
          <button
            type="button"
            className="hootVerticalLoadMore"
            onClick={handleLoadMore}
          >
            Load More
          </button>
        )}
      </div>
      <div className="app"> <FiDownload style={{marginRight: "12px"}} />
      Download the App
      </div>
      {displayedHoots.length === 0 && (
        <p className="hootVerticalEmpty">No hoots to display.</p>
      )}
    </section>
  );
}
