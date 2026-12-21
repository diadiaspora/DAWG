import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import { Link } from "react-router-dom";
import { BiWorld } from "react-icons/bi";
import { IoMdCalendar } from "react-icons/io";

import "./UserPlans.css";

export default function UserPlans() {
  const [plans, setPlans] = useState([]);
  const [hoveredPlanId, setHoveredPlanId] = useState(null);

  useEffect(() => {
    async function fetchPlans() {
      try {
        const data = await planService.getUserPlans();
        setPlans(data);
      } catch (err) {
        console.error("Error fetching plans:", err);
      }
    }
    fetchPlans();
  }, []);

  const promoCards = [
    {
      id: "promo-1",
      title: "Pet Insurance",
      text: "Protect your travel buddy with international pet insurance.",
      link: "https://your-affiliate-link.com/insurance1",
    },
    {
      id: "promo-2",
      title: "Flight Deals",
      text: "Book cheap flights for you and your pet.",
      link: "https://your-affiliate-link.com/flights",
    },
    {
      id: "promo-3",
      title: "Pet Travel Gear",
      text: "Top-rated carriers and accessories for travel.",
      link: "https://your-affiliate-link.com/gear",
    },
    {
      id: "promo-4",
      title: "Vet Access Anywhere",
      text: "Get 24/7 international virtual vet access.",
      link: "https://your-affiliate-link.com/vet",
    },
  ];

  return (
    <div className="user-plans">
      <div className="blue-plans">
        <h1 style={{}}>Upcoming Trips</h1>
      </div>

      {plans.length ? (
        <div
          style={{
            overflowX: "auto",
            paddingBottom: "16px",
            width: "1080px",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <ul
            style={{
              display: "flex",
              gap: "16px",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "thin",
              scrollbarColor: "#1E3769 #f0f0f0",
              paddingBottom: "8px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {plans.map((plan) => (
              <li
                key={plan._id}
                style={{ flex: "0 0 auto", width: "300px" }}
                onMouseEnter={() => setHoveredPlanId(plan._id)}
                onMouseLeave={() => setHoveredPlanId(null)}
              >
                <Link
                  to={`${plan._id}`}
                  style={{
                    display: "block",
                    position: "relative",
                    overflow: "hidden",
                    border:
                      hoveredPlanId === plan._id
                        ? "2px solid #57B6CC"
                        : "1px solid #BCC7D4",
                    borderRadius: "25px",
                    padding: "16px",
                    scrollSnapAlign: "start",
                    backgroundImage: plan.destinationImage?.url
                      ? `linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)), url("${plan.destinationImage.url}")`
                      : "linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)), linear-gradient(135deg, #1e3769, #57b6cc)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    textDecoration: "none",
                    color: "#ffffff",
                    height: "180px",
                    transition: "border-color 0.3s ease, transform 0.3s ease",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {/* <BiWorld color="#ffffff" /> */}
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "800",
                        marginLeft: "8px",
                        marginTop: "0",
                        color: "#000000",
                      }}
                    >
                      {plan.destination}
                    </h3>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      marginTop: "12px",
                      alignItems: "center",
                    }}
                  >
                    {/* <IoMdCalendar color="#4AA692" /> */}
                    <p
                      style={{
                        fontSize: "16px",
                        marginLeft: "8px",
                        marginTop: "0",
                        color: "#000000",
                        fontWeight: "700",
                      }}
                    >
                      {plan.month} {plan.day}, {plan.year}
                    </p>
                  </div>
                  {/* 
                  {plan.notes && (
                    <p
                      style={{
                        marginTop: "8px",
                        fontSize: "14px",
                        color: "#555",
                      }}
                    >
                      {plan.notes}
                    </p>
                  )} */}
                  <button style={{ marginLeft: "180px", color: "#1E3769", fontSize: "16px", padding: "0px", backgroundColor: "transparent", border: "0px", marginTop: "80px" }}>
                    {" "}
                    View Plan
                  </button>
                </Link>
              </li>
            ))}

            {promoCards.map((promo) => (
              <li
                key={promo.id}
                style={{
                  flex: "0 0 auto",
                  width: "300px",
                }}
              >
                <a
                  href={promo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    border: "1px solid #d3d3d3",
                    borderRadius: "25px",
                    padding: "16px",
                    scrollSnapAlign: "start",
                    backgroundColor: "#fff",
                    textDecoration: "none",
                    color: "#1E3769",
                    height: "180px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
                    transition: "background-color 0.3s ease",
                  }}
                >
                  <h3 style={{ marginTop: "0", fontSize: "16px" }}>
                    {promo.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      marginTop: "8px",
                      color: "#555",
                    }}
                  >
                    {promo.text}
                  </p>
                  <p style={{ marginTop: "auto", fontSize: "12px" }}>
                    Learn more →
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>You haven’t created any plans yet.</p>
      )}
    </div>
  );
}
