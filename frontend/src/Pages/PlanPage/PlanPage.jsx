import { useState, useEffect, useRef } from "react";
import Header from "../../Components/Header/Header.jsx";
import PlanBasicsForm from "../../Components/PlanBasicsForm/PlanBasicsForm.jsx";
import SearchComponent from "../../Components/SearchComponent/SearchComponent.jsx";
import Marketplace from "../../Components/Marketplace/Marketplace.jsx";
import MarketplaceMobile from "../../Components/MarketplaceMobile/MarketplaceMobile.jsx"; // import mobile version
import HotelComponent from "../../Components/HotelComponent/HotelComponent";
import Destinations from "../../Components/Destinations/Destinations";
import UsersPlans from "../../Components/UsersPlans/UsersPlans";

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
            <div className="seperator-mobile" style={{fontSize: "20px", paddingTop: "24px", marginBotton: "0px", marginLeft: "0px", marginRight: "0px"}}>
              Create a Plan
            </div>
            <PlanBasicsForm
              planId={planId}
              setPlanId={setPlanId}
              user={user}
              setUser={setUser}
            />
          </div>

          {user && (
            <div style={{ marginTop: "24px" }}>
              <UsersPlans user={user} />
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
             <div className="seperator-mobile" style={{marginTop: "25px", marginBottom: "0px", marginLeft: "0px", marginRight: "0px"}}>
              If you dont know where your going<br></br> go with your dog
            </div>
            <Destinations />
          </div>
          {/* <div style={{ marginTop: "-30px", marginLeft: "42px" }}>
            {isMobile ? <MarketplaceMobile /> : <Marketplace />}
          </div> */}
        </div>
        {/* <Articles />  */}
      </section>
    </>
  );
}
