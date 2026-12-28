import React, { useState, forwardRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegComment } from "react-icons/fa";
import { IoMdHeartEmpty } from "react-icons/io";
import { FaHeart } from "react-icons/fa6";
import "./HootCard.css";
import * as hootService from "../../services/hootService";
import CommentForm from "../CommentForm/CommentForm";
import CommentThread from "../CommentThread/CommentThread";
import CommentTree from "../CommentTree/CommentTree";

const HootCard = forwardRef(function HootCard({ hoot, user, setUser }, ref) {
  const navigate = useNavigate();
  const [localHoot, setLocalHoot] = useState(hoot);

  const handleAddComment = async (commentFormData) => {
    try {
      await hootService.comment(localHoot._id, commentFormData);
      const updated = await hootService.show(localHoot._id);
      setLocalHoot(updated);
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };

  const handleLikeClick = async (e) => {
    e.stopPropagation();

    try {
      // Anonymous visitors can like, but cannot unlike
      if (!user) {
        const guestId = localStorage.getItem("dawgGuestId");

        if (guestId && localHoot.guestLikes?.includes(guestId)) {
          return;
        }

        const updated = await hootService.likeHoot(localHoot._id);
        setLocalHoot(updated);
        return;
      }

      // Registered users can like and unlike
      let updated;

      if (localHoot.likes?.includes(user._id)) {
        updated = await hootService.unlikeHoot(localHoot._id);
      } else {
        updated = await hootService.likeHoot(localHoot._id);
      }

      setLocalHoot(updated);
    } catch (err) {
      console.error("Like/unlike failed", err);
    }
  };

  const handleCommentClick = (e) => {
    e.stopPropagation();
    navigate(`/hoots/${localHoot._id}`);
  };

  const nestedComments = localHoot?.comments
    ? CommentTree(localHoot.comments)
    : [];

  const previewText =
    localHoot.text.length > 150
      ? localHoot.text.slice(0, 150) + "…"
      : localHoot.text;

  return (
    <div
      ref={ref}
      className="hoot-card"
      onClick={() => navigate(`/hoots/${localHoot._id}`)}
    >
      <header
        style={{
          marginBottom: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={
              localHoot.author?.avatar || "https://i.ibb.co/5x5Td7ks/av-1.png"
            }
            alt="Avatar"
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
            {localHoot.author?.username
              ? localHoot.author.username.charAt(0).toUpperCase() +
                localHoot.author.username.slice(1)
              : "Anonymous"}
          </p>
        </div>

        <p
          style={{
            fontWeight: "bold",
            fontSize: "14px",
            color: "#888888",
            margin: "0",
            fontFamily: "Manrope, sans-serif",
          }}
        >
          {new Date(localHoot.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </p>
      </header>

      {localHoot.gifUrl && (
        <img
          src={localHoot.gifUrl}
          alt="Hoot GIF"
          style={{
            width: "100%",
            maxHeight: "100%",
            objectFit: "cover",
            borderRadius: "25px",
            marginBottom: "0px",
          }}
        />
      )}

      <div
        style={{
          marginLeft: "0px",
          border: "1px solid #d3d3d3",
          padding: "12px",
          borderRadius: "20px",
          backgroundColor: "#F9F9F9",
          marginTop: "24px",
          marginBottom: "12px",
        }}
      >
        <h3
          style={{
            fontWeight: "bold",
            fontSize: "16px",
            color: "#000000",
            fontFamily: "Manrope, sans-serif",
          }}
        >
          {localHoot.title}
        </h3>

        <p
          style={{
            fontWeight: "500",
            fontSize: "14px",
            color: "#000000",
            fontFamily: "Manrope, sans-serif",
            margin: 0,
            lineHeight: "1.5em",
            whiteSpace: "pre-wrap",
          }}
        >
          {localHoot.text}
        </p>
      </div>

      {/* Likes and comments */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "16px",
          marginTop: "0px",
          marginBottom: "12px",
        }}
      >
        {/* Likes */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "16px",
            fontFamily: "Manrope, sans-serif",
          }}
        >
          {(user && localHoot.likes?.includes(user._id)) ||
          (!user &&
            (localHoot.guestLikes || []).includes(
              localStorage.getItem("dawgGuestId"),
            )) ? (
            <FaHeart
              style={{
                color: "red",
                cursor: user ? "pointer" : "default",
              }}
              onClick={handleLikeClick}
            />
          ) : (
            <IoMdHeartEmpty
              style={{ cursor: "pointer" }}
              onClick={handleLikeClick}
            />
          )}

          <span>
            {(localHoot.likes?.length || 0) +
              (localHoot.guestLikes?.length || 0)}
          </span>
        </div>

        {/* Comments - display only */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "16px",
            fontFamily: "Manrope, sans-serif",
          }}
        >
          <FaRegComment />

          <span style={{ fontSize: "16px" }}>
            {localHoot.comments?.length || 0}
          </span>
        </div>
      </div>
      <div style={{ marginBottom: "12px" }}>
        <CommentForm handleAddComment={handleAddComment} parentId={null} />
      </div>
      <div>
        {!localHoot.comments?.length && (
          <p
            style={{
              borderStyle: "solid",
              borderWidth: "1px",
              borderColor: "#E9E9E9",
              borderRadius: "25px",
              marginLeft: "42px",
              padding: "12px",
              marginTop: "8px",
            }}
          >
            There are no comments.
          </p>
        )}

        {nestedComments.map((comment) => (
          <CommentThread
            key={comment._id}
            comment={comment}
            handleAddComment={handleAddComment}
            hootId={localHoot._id}
            user={user}
          />
        ))}
      </div>
    </div>
  );
});

export default HootCard;