
import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import { Link } from "react-router-dom";

import "./UserPlansMobile.css";

export default function UserPlansMobile() {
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
      id: "insurance",
      title: "Pet Insurance",
      subtitle: "Travel with peace of mind",
    },
    {
      id: "flights",
      title: "Flight Deals",
      subtitle: "Find flights for your next adventure",
    },
    {
      id: "gear",
      title: "Pet Travel Gear",
      subtitle: "Get ready for the journey",
    },
  ];

  return (
    <div className="user-plans-mobile">
      <div className="seperator-mobilezz">
        <h1>Upcoming Trips</h1>
      </div>

      <div className="user-plans-mobile-viewport">
        <div className="user-plans-mobile-carousel">
          <ul className="user-plans-mobile-list">
            {plans.map((plan) => (
              <li
                key={plan._id}
                className="user-plans-mobile-item"
                onMouseEnter={() => setHoveredPlanId(plan._id)}
                onMouseLeave={() => setHoveredPlanId(null)}
              >
                <Link
                  to={`${plan._id}`}
                  className="user-plans-mobile-card"
                  style={{
                    border:
                      hoveredPlanId === plan._id
                        ? "2px solid #57B6CC"
                        : "1px solid #BCC7D4",
                    backgroundImage: plan.destinationImage?.url
                      ? `linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)), url("${plan.destinationImage.url}")`
                      : "linear-gradient(rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.45)), linear-gradient(135deg, #1e3769, #57b6cc)",
                  }}
                >
                  <h3>{plan.destination}</h3>

                  <p className="user-plans-mobile-date">
                    {plan.month} {plan.day}, {plan.year}
                  </p>

                  <span className="user-plans-mobile-view">
                    View Plan
                  </span>
                </Link>
              </li>
            ))}

            {promoCards.map((promo) => (
              <li
                key={promo.id}
                className="user-plans-mobile-item"
              >
                <div
                  className="user-plans-mobile-card user-plans-mobile-promo"
                  style={{
                    background:
                      "linear-gradient(135deg, #1e3769, #57b6cc)",
                  }}
                >
                  <h3>{promo.title}</h3>

                  <p className="user-plans-mobile-date">
                    {promo.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
