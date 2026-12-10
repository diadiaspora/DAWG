import { useState, useEffect, useRef } from "react";
import { IoIosHeart } from "react-icons/io";
import "./AllUsersCarousel.css";

export default function AllUsersCarousel() {
  const scrollRef = useRef(null);
  const [allImages, setAllImages] = useState([]);
  console.log(allImages);
  // Shuffle helper
  const shuffleArray = (array) =>
    array
      .map((value) => ({ value, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ value }) => value);

  // Fetch all gallery images on mount
  useEffect(() => {
    const fetchAllImages = async () => {
      try {
        const res = await fetch("/api/gallerys/all");
        if (!res.ok) throw new Error("Failed to fetch images");
        const data = await res.json();
        setAllImages(shuffleArray(data.images || []));
      } catch (err) {
        console.error(err);
      }
    };

    fetchAllImages();
  }, []);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollSpeed = 1;
    const scrollInterval = 30;

    const intervalId = setInterval(() => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += scrollSpeed;
      }
    }, scrollInterval);

    return () => clearInterval(intervalId);
  }, [allImages]);

  return (
    <div>
      <div ref={scrollRef} className="gallery-scroll-container">
        {allImages.length === 0 && <p>No images available.</p>}

        {[...allImages, ...allImages].map((img, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "300px",
              minWidth: "200px",
              flexShrink: 0,
              border: "1px solid #d3d3d3",
              boxShadow: "1px 2px 20px rgba(129, 129, 129, 0.2)",
              borderRadius: "20px",
              padding: "6px",
            }}
          >
            <div
              style={{
                display: "flex",
                marginBottom: "6px",
                justifyContent: "flex-start",
              }}
            >
              <img
                src={img.avatarUrl}
                alt="avatar"
                style={{
                  marginLeft: "-73px",
                  width: "24px",
                  height: "24px",
                  borderRadius: "150%",
                  objectFit: "cover",
                  marginBottom: "4px",
                }}
              />
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "14px",
                  color: "#000000",
                  marginLeft: "8px",
                  marginTop: "3px",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                {img.username}
              </div>
              <div
                style={{
                  marginTop: "4px",
                  fontWeight: "bold",
                  marginLeft: "6px",
                  fontSize: "14px",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                <IoIosHeart />
                's'
              </div>
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: "bold",
                  fontSize: "14px",
                  color: "#000000",
                  marginLeft: "4px",
                  marginTop: "3px",
                }}
              >
                {img.petName}
              </div>
            </div>

            <img
              src={img.imageUrl}
              alt={`Gallery image ${idx + 1}`}
              style={{
                height: "200px",
                width: "100%",
                borderRadius: "20px",
               
                objectFit: "cover",
                cursor: "pointer",
                userSelect: "none",
              }}
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
