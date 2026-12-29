import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import { Link } from "react-router-dom";

import "./UserPlans.css";

export const promoCards = [
  {
    id: "promo-1",
    title: "Bike Rental",
    text: "Rent bikes or motorcycles anywhere in the world.",
    image: "/bike_rental.jpg",
    link: "https://bikesbooking.tpx.gr/aFdx6atB",
  },
  {
    id: "promo-2",
    title: "Flight Cancellation Protection",
    text: "Get help claiming compensation for delayed or canceled flights.",
    image: "/flight.jpg",
    link: "https://airhelp.tpx.gr/0sxEaQUb",
  },
  {
    id: "promo-3",
    title: "Luggage Storage",
    text: "Store your luggage with our trusted local partners.",
    image: "/luggage.jpg",
    link: "https://radicalstorage.tpx.gr/z3yGByQI",
  },
  {
    id: "promo-4",
    title: "NordVPN eSim",
    text: "eSIM data for international travel.",
    image: "/cell.jpg",
    link: "https://saily.tpx.gr/c6vYdIzB",
  },
];

export default function UserPlans() {
  const [plans, setPlans] = useState([]);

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

  return (
    <div className="user-plans">
      <div className="seperator" style={{ marginTop: "24px" }}>
        <h1>Upcoming Trips</h1>
      </div>

      {plans.length ? (
        <div className="user-plans-carousel">
          <ul>
            {plans.map((plan) => (
              <li key={plan._id}>
                <article className="user-plan-card">
                  <Link to={`${plan._id}`} className="user-plan-link">
                    <div className="user-plan-image">
                      {plan.destinationImage?.url ? (
                        <img
                          src={plan.destinationImage.url}
                          alt={
                            plan.city || plan.destination || "Trip destination"
                          }
                        />
                      ) : (
                        <div className="user-plan-placeholder">
                          <span>DAWG</span>
                          <p>Destination Image</p>
                        </div>
                      )}
                    </div>

                    <div className="user-plan-info">
                      <h3>{plan.city || plan.destination}</h3>

                      {plan.country && (
                        <p className="user-plan-country">{plan.country}</p>
                      )}

                      <p className="user-plan-date">
                        {plan.month} {plan.day}, {plan.year}
                      </p>
                    </div>
                  </Link>

                  <Link to={`${plan._id}`} className="user-plan-button">
                    View Plan
                  </Link>
                </article>
              </li>
            ))}

            {promoCards.map((promo) => (
              <li key={promo.id}>
                <article className="user-plan-card promo-card">
                  <a
                    href={promo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="user-plan-link"
                  >
                    <div className="user-plan-image">
                      <img src={promo.image} alt={promo.title} />
                    </div>

                    <div className="user-plan-info">
                      <h3>{promo.title}</h3>
                      <p className="promo-card-text">{promo.text}</p>
                    </div>
                  </a>

                  <a
                    href={promo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="user-plan-button"
                  >
                    Learn More
                  </a>
                </article>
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
