import { useEffect, useState } from "react";
import * as hootService from "../../services/hootService";
import HootForm from "../../Components/HootForm/HootForm";
import CommentForm from "../CommentForm/CommentForm";
import CommentTree from "../CommentTree/CommentTree";
import CommentThread from "../CommentThread/CommentThread";
import LinkifyText from "../LinkifyText/LinkifyText";
import "./HootDetails.css";

const HootDetails = ({ hootId, user, setUser }) => {
  const [hoot, setHoot] = useState(null);

  useEffect(() => {
    async function fetchHoot() {
      try {
        const data = await hootService.show(hootId);
        setHoot(data);
      } catch (err) {
        console.error("Failed to fetch hoot", err);
      }
    }

    if (hootId) fetchHoot();
  }, [hootId]);

  const handleAddComment = async (commentFormData) => {
    try {
      await hootService.comment(hootId, commentFormData);
      const updatedHoot = await hootService.show(hootId);
      setHoot(updatedHoot);
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };
  
  if (!hoot) return <main>Loading...</main>;

  const handleAddHoot = async (newHootData) => {
    const createdHoot = await hootService.create(newHootData);
    console.log("New hoot created:", createdHoot);

  };

  const nestedComments = hoot?.comments ? CommentTree(hoot.comments) : [];

  return (
    <main className="main-detail">
      <div className="detail-wrapper">
        <section className="detail-section">
          <div className="detail-card-wrapper">
            <div
              style={{
                borderStyle: "solid",
                borderWidth: "1px",
                borderColor: "#d3d3d3",
                borderRadius: "50px",
                paddingBottom: "24px",
                backgroundColor: "#ffffff",

                paddingLeft: "12px",
                paddingRight: "12px",
                paddingTop: "24px",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  marginBottom: "18px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <img
                  src={
                    hoot.author?.avatar || "https://i.ibb.co/5x5Td7ks/av-1.png"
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
                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  <strong>
                    {hoot.author?.username
                      ? hoot.author.username.charAt(0).toUpperCase() +
                        hoot.author.username.slice(1)
                      : "Anonymous"}
                  </strong>
                </p>
                <div style={{ marginLeft: "auto" }}>
                  <p
                    style={{
                      fontWeight: "bold",
                      fontSize: "18px",
                      color: "#000000",
                      marginLeft: "6px",
                      marginTop: "0px",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    {new Date(hoot.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              {hoot.gifUrl && (
                <div
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                  }}
                >
                  <img
                    src={hoot.gifUrl}
                    alt="GIF"
                    style={{
                      width: "100%",
                      height: "400px",
                      objectFit: "cover",
                      display: "block",
                      borderRadius: "20px",
                      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                    }}
                  />
                </div>
              )}
              <div
                style={{
                  marginLeft: "0px",
                  border: "1px solid #d3d3d3",
                  padding: "12px",
                  borderRadius: "20px",

                  backgroundColor: "#F9F9F9",
                  marginTop: "24px",
                  marginBottom: "24px",
                }}
              >
                <h1
                  style={{
                    fontWeight: "bold",
                    fontSize: "16px",
                    color: "#000000",

                    fontFamily: "Manrope, sans-serif",
                  }}
                >
                  {hoot.title}
                </h1>
                <p
                  style={{
                    fontWeight: "500",
                    fontSize: "14px",
                    color: "#000000",
                    fontFamily: "Manrope, sans-serif",
                    lineHeight: "1.5em",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  <LinkifyText text={hoot.text || ""} />
                </p>
              </div>
              <CommentForm
                handleAddComment={handleAddComment}
                parentId={null}
              />

              <div style={{ marginTop: "24px" }}>
                {!hoot.comments?.length && (
                  <p
                    style={{
                      borderStyle: "solid",
                      borderWidth: "1px",
                      borderColor: "#E9E9E9",
                      borderRadius: "7px",
                      marginLeft: "42px",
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
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section></section>
      </div>
      <div
        className="form"
        style={{
          marginLeft: "24px",
          border: "1px solid #d3d3d3",
          borderRadius: "50px",
          width: "310px",
          backgroundColor: "#ffffff",
        }}
      >
        <HootForm handleAddHoot={handleAddHoot} />
      </div>
    </main>
  );
};

export default HootDetails;
