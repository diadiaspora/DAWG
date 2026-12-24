import { useState, useEffect } from "react";
import { RiFolderUploadFill } from "react-icons/ri";
import "./UserCarousel.css";

export default function UsersCarousel({ user, profile }) {
  const [galleryImages, setGalleryImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [hover, setHover] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteMode, setDeleteMode] = useState(false);
  const [deleteHover, setDeleteHover] = useState(false);

  useEffect(() => {
    if (!profile || !profile._id) return;

    const fetchImages = async () => {
      try {
        const res = await fetch(`/api/gallerys/${profile._id}`);
        if (!res.ok) throw new Error("Failed to fetch gallery");
        const data = await res.json();
        setGalleryImages(data.photoGallery || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchImages();
  }, [profile?._id]);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch(`/api/gallerys/upload/${profile._id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const contentType = res.headers.get("content-type") || "";

      if (!res.ok) {
        if (contentType.includes("application/json")) {
          const errorData = await res.json();
          throw new Error(errorData.message || "Upload failed");
        } else {
          const text = await res.text();
          throw new Error(text || "Upload failed");
        }
      }

      if (contentType.includes("application/json")) {
        const responseData = await res.json();
        setGalleryImages(responseData.gallery.photoGallery);
      } else {
        throw new Error("Unexpected response format");
      }
    } catch (err) {
      alert(err.message);
      console.error(err);
    } finally {
      setUploading(false);
      e.target.value = null;
    }
  };

  const handleDeleteImage = async (imageUrl) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    setDeleting(true);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`/api/gallerys/delete/${profile._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ imageUrl }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to delete image");
      }

      const responseData = await res.json();
      setGalleryImages(responseData.gallery.photoGallery);
    } catch (err) {
      alert(err.message);
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  if (!user) {
    return <p>Please log in to see and upload your gallery images.</p>;
  }

  return (
    <div className="gallery-container">
      <div className="sep">
        <h1 className="gallery-heading">Share your dawg with the world</h1>

        <label
          htmlFor="file-upload"
          className={`gallery-upload-button ${hover ? "hovered" : ""}`}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {uploading ? (
            "Uploading..."
          ) : (
            <>
              <RiFolderUploadFill /> &nbsp; Upload Images
            </>
          )}
        </label>

        <button
          onClick={() => setDeleteMode(!deleteMode)}
          onMouseEnter={() => setDeleteHover(true)}
          onMouseLeave={() => setDeleteHover(false)}
          className={`gallery-delete-button ${
            deleteMode ? "delete-mode" : ""
          } ${deleteHover ? "hovered" : ""}`}
        >
          {deleteMode ? "Done Deleting" : "Delete Images"}
        </button>

        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          style={{ display: "none" }}
        />
      </div>

      <div className="gallery-scroll">
        {galleryImages.length === 0 ? (
          <div className="gallery-empty">Add Images</div>
        ) : (
          galleryImages.map((url, idx) => (
            <div className="gallery-image-wrapper" key={idx}>
              <img
                src={url}
                alt={`Gallery image ${idx + 1}`}
                draggable={false}
              />

              {deleteMode && (
                <button
                  onClick={() => handleDeleteImage(url)}
                  disabled={deleting}
                  className="gallery-delete-image"
                  title="Delete Image"
                >
                  &times;
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
