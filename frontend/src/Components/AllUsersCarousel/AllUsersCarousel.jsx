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
                width: "100%",
                boxSizing: "border-box",
                marginBottom: "6px",
                alignItems: "center",
                justifyContent: "flex-start",
                overflow: "hidden",
              }}
            >
              <img
                src={
                  img.avatarUrl || "https://www.dawgtravel.app/dawgmoney.png"
                }
                alt="avatar"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src =
                    "https://www.dawgtravel.app/dawgmoney.png";
                }}
                style={{
                  marginLeft: "0px",
                  width: "32px",
                  height: "32px",
                  borderRadius: "150%",
                  objectFit: "cover",
                  marginBottom: "0px",
                }}
              />
              <div
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  color: "#000000",
                  marginLeft: "8px",
                  marginTop: "0px",
                  fontFamily: "Manrope, sans-serif",
                }}
              >
                {img.username
                  ? img.username.charAt(0).toUpperCase() + img.username.slice(1)
                  : "Someone"}
              </div>
              <div
                style={{
                  marginTop: "0px",
                  fontWeight: "bold",
                  marginLeft: "6px",
                }}
              >
                <div style={{ display: "flex" }}>
                  <IoIosHeart size={18} color="red" />
                  <div
                    style={{
                      marginTop: "0px",
                      fontWeight: "bold",
                      marginLeft: "0px",
                      fontSize: "18px",
                      fontFamily: "Manrope, sans-serif",
                    }}
                  >
                    's
                  </div>
                </div>
              </div>
              <div
                style={{
                  fontFamily: "Manrope, sans-serif",
                  fontWeight: "bold",
                  fontSize: "18px",
                  color: "#000000",
                  marginLeft: "4px",
                  marginTop: "0px",
                }}
              >
                {img.petName
                  ? img.petName.charAt(0).toUpperCase() + img.petName.slice(1)
                  : "their Dawg"}
              </div>
            </div>

            <img
              src={img.imageUrl}
              alt={`Gallery image ${idx + 1}`}
              style={{
                height: "260px",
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
