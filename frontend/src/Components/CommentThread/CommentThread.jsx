import { useState } from "react";
import CommentForm from "../../Components/CommentForm/CommentForm";
import NestedComments from "../NestedComments/NestedComments";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import * as hootService from "../../services/hootService";

export default function CommentThread({
  comment,
  handleAddComment,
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
    await hootService.likeComment(hootId, comment._id);

    // Refresh the comment's like data without reloading the page
    const updatedHoot = await hootService.show(hootId);

    const updatedComment = updatedHoot.comments.find(
      (item) => item._id === comment._id,
    );

    if (updatedComment) {
setLocalLikes(updatedComment.likes || []);
setLocalGuestLikes(updatedComment.guestLikes || []);
    }
  } catch (err) {
    console.error("Failed to like comment:", err);
  }
};

  return (
    <article
      style={{
        border: "1px solid #d3d3d3",
        borderRadius: "20px",
        padding: "24px",
        backgroundColor: "#fff",
        marginLeft: "0px",
        marginTop: "12px",
      }}
    >
      <header>
        <p
          style={{
            fontSize: "14px",
            marginBottom: "12px",
            fontSize: "16px",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "700",
          }}
        >
          <strong>{comment.author?.name || "Anonymous"}</strong> —{" "}
          {new Date(comment.createdAt).toLocaleDateString()}
        </p>
      </header>

      <p
        style={{
          marginBottom: "8px",
          fontSize: "14px",
          fontFamily: "Manrope, sans-serif",
          fontWeight: 500,
        }}
      >
        {comment.text}
      </p>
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
          fontFamily: "Manrope, sans-serif",
          fontWeight: 600,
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

      {/* Replies inside the same card */}
      <div style={{ marginTop: "12px" }}>
        {comment.replies?.map((reply) => (
          <NestedComments
            key={reply._id}
            comment={reply}
            handleAddComment={handleAddComment}
            depth={1}
            hootId={hootId}
            user={user}
          />
        ))}
      </div>
    </article>
  );
}
