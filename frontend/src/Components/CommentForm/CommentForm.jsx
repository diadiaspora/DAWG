import { useState, useEffect } from "react";
import { useState, useEffect, useRef } from "react";
import "./CommentForm.css";

const CommentForm = ({ handleAddComment, parentId = null, onCancel }) => {
  const [formData, setFormData] = useState({ text: "" });
  const [isMobile, setIsMobile] = useState(false);
  const textareaRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 480);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

const handleSubmit = (evt) => {
  evt.preventDefault();

  textareaRef.current?.blur();

  const dataToSend = { ...formData };
  if (parentId) dataToSend.parentId = parentId;
  handleAddComment(dataToSend);
  setFormData({ text: "" });
  if (onCancel) onCancel();
};

  return (
    <form
      onSubmit={handleSubmit}
      style={{ marginLeft: parentId ? "60px" : "0px", marginBottom: "0px" }}
    >
      <div>
        <label htmlFor="text-input" hidden>
          Comment
        </label>
        <div className="commdiv">
          <textarea
            ref={textareaRef}
            className="texta"
            required
            name="text"
            id="text-input"
            value={formData.text}
            onChange={handleChange}
          />
          <button type="submit" className="comment-btn">
            {parentId ? "Reply" : "Comment"}
          </button>
        </div>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              marginTop: "4px",
              marginLeft: "8px",
              fontSize: "12px",
              background: "none",
              border: "none",
              color: "#666",
              cursor: "pointer",
              width: isMobile ? "calc(100% + 20px)" : "170px",
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentForm;
