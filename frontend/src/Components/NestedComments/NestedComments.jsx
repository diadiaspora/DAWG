import { useState } from "react";
import CommentForm from "../../Components/CommentForm/CommentForm";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import * as hootService from "../../services/hootService";

export default function NestedComment({
  comment,
  handleAddComment,
  depth = 0,
  hootId,
  user,
}) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [localLikes, setLocalLikes] = useState(comment.likes || []);
  const [localGuestLikes, setLocalGuestLikes] = useState(
    comment.guestLikes || [],
  );

  const toggleReplyForm = () => setShowReplyForm((prev) => !prev);

const handleLikeComment = async () => {
  try {
    const updated = await hootService.likeComment(hootId, comment._id);

    setLocalLikes(updated.likes || []);
    setLocalGuestLikes(updated.guestLikes || []);
  } catch (err) {
    console.error("Failed to like comment:", err);
  }
};

  const indentStyle = {
    marginLeft: `${depth * 24}px`,
    paddingLeft: "12px",
    borderLeft: depth > 0 ? "1px solid #E9E9E9" : "none",
    marginTop: "12px",
  };

  return (
    <div style={indentStyle}>
      <header>
        <p style={{ fontSize: "14px", marginBottom: "6px" }}>
          <strong>{comment.author?.name || "Anonymous"}</strong> —{" "}
          {new Date(comment.createdAt).toLocaleDateString()}
        </p>
      </header>

      <p style={{ marginBottom: "8px" }}>{comment.text}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {(user &&
          localLikes.some(
            (id) => (id._id || id).toString() === user._id.toString(),
          )) ||
        localGuestLikes.includes(localStorage.getItem("dawgGuestId")) ? (
          <FaHeart
            style={{ color: "red", cursor: user ? "pointer" : "default" }}
            onClick={handleLikeComment}
          />
        ) : (
          <FaRegHeart
            style={{ cursor: "pointer" }}
            onClick={handleLikeComment}
          />
        )}

        <span>{localLikes.length + localGuestLikes.length}</span>
      </div>

      <button
        onClick={toggleReplyForm}
        style={{
          fontSize: "12px",
          background: "none",
          border: "none",
          color: "#1E3769",
          cursor: "pointer",
          padding: 0,
        }}
      >
        {showReplyForm ? "Cancel" : "Reply"}
      </button>

      {showReplyForm && (
        <div style={{ marginTop: "8px" }}>
          <CommentForm
            handleAddComment={handleAddComment}
            parentId={comment._id}
            onCancel={toggleReplyForm}
          />
        </div>
      )}

      <div style={{ marginTop: "12px" }}>
        {comment.replies?.map((reply) => (
          <NestedComment
            key={reply._id}
            comment={reply}
            handleAddComment={handleAddComment}
            depth={depth + 1}
            hootId={hootId}
            user={user}
          />
        ))}
      </div>
    </div>
  );
}
