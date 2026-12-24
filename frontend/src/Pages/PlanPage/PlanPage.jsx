import { useState, useEffect, useRef } from "react";
import Header from "../../Components/Header/Header.jsx";
import PlanBasicsForm from "../../Components/PlanBasicsForm/PlanBasicsForm.jsx";
import SearchComponent from "../../Components/SearchComponent/SearchComponent.jsx";
import Marketplace from "../../Components/Marketplace/Marketplace.jsx";
import MarketplaceMobile from "../../Components/MarketplaceMobile/MarketplaceMobile.jsx";
import HotelComponent from "../../Components/HotelComponent/HotelComponent";
import Destinations from "../../Components/Destinations/Destinations";
import UsersPlans from "../../Components/UsersPlans/UsersPlans";
import UserPlansMobile from "../../Components/UserPlansMobile/UserPlansMobile";

import "./PlanPage.css";

export default function PlanPage({ user, setUser }) {
  const [planId, setPlanId] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const klookRef = useRef(null);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <section className="plan">
        <div>
          <div>
            <div>
              <div className="seperator-mobilez">Create a Plan</div>
            </div>

            <PlanBasicsForm
              planId={planId}
              setPlanId={setPlanId}
              user={user}
              setUser={setUser}
            />
          </div>

          {user && (
            <div className="user-plans-slot">
              {isMobile ? (
                <UserPlansMobile user={user} />
              ) : (
                <UsersPlans user={user} />
              )}
            </div>
          )}

          <div
            style={{
              maxWidth: "1080px",
              width: "100%",
              margin: "0 auto",
            }}
          >
            <div className="seperator" style={{ marginTop: "24px" }}>
              If you dont know where your going, go with your dawg
            </div>

            <div
              className="seperator-mobilezz"
              style={{
                fontSize: "16px",
                marginTop: "16px",
              }}
            >
              If you dont know where your going
              <br />
              go with your dog
            </div>

            <Destinations />
          </div>
        </div>
      </section>
    </>
  );
}
