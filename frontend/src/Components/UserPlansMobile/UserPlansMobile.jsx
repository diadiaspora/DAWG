import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import { Link } from "react-router-dom";
import { promoCards } from "../UsersPlans/UsersPlans";

import "./UserPlansMobile.css";

export default function UserPlansMobile() {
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
    <div className="user-plans-mobile">
      <div className="seperator-mobilezz">
        <h1>Upcoming Trips</h1>
      </div>

      <div className="user-plans-mobile-viewport">
        <div className="user-plans-mobile-carousel">
          <ul className="user-plans-mobile-list">
            {plans.map((plan) => (
              <li key={plan._id} className="user-plans-mobile-item">
                <article className="user-plans-mobile-card">
                  <Link to={`${plan._id}`} className="user-plans-mobile-link">
                    <div className="user-plans-mobile-image">
                      {plan.destinationImage?.url ? (
                        <img
                          src={plan.destinationImage.url}
                          alt={
                            plan.city || plan.destination || "Trip destination"
                          }
                        />
                      ) : (
                        <div className="user-plans-mobile-placeholder">
                          <span>DAWG</span>
                          <p>Destination Image</p>
                        </div>
                      )}
                    </div>

                    <div className="user-plans-mobile-info">
                      <h3>{plan.city || plan.destination}</h3>

                      {plan.country && (
                        <p className="user-plans-mobile-country">
                          {plan.country}
                        </p>
                      )}

                      <p className="user-plans-mobile-date">
                        {plan.month} {plan.day}, {plan.year}
                      </p>
                    </div>
                  </Link>

                  <Link to={`${plan._id}`} className="user-plans-mobile-button">
                    View Plan
                  </Link>
                </article>
              </li>
            ))}

            {promoCards.map((promo) => (
              <li key={promo.id} className="user-plans-mobile-item">
                <article className="user-plans-mobile-card">
                  <div className="user-plans-mobile-link">
                    <div className="user-plans-mobile-image">
                      <img src={promo.image} alt={promo.title} />
                    </div>

                    <div className="user-plans-mobile-info">
                      <h3>{promo.title}</h3>
                      <p className="user-plans-mobile-promo-text">
                        {promo.text}
                      </p>
                    </div>
                  </div>

                  <a
                    href={promo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="user-plans-mobile-button"
                  >
                    Learn More
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
