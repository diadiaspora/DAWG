import { useState, useEffect } from "react";
import HeadButtons from "../HeadButtons/HeadButtons.jsx";
import SearchFlights from "../SearchFlights/SearchFlights.jsx";
import SearchAirlines from "../SearchAirlines/SearchAirlines.jsx";
import SearchDocuments from "../SearchDocuments/SearchDocuments.jsx";
import SearchServices from "../SearchServices/SearchServices.jsx";
import "./SearchComponent.css";

const SearchComponent = () => {
  const [activeForm, setActiveForm] = useState("flights");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const isNowMobile = window.innerWidth <= 480;
      setIsMobile(isNowMobile);
 setActiveForm("flights");
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div>
        
        <div className="headerWrapper">
          <div className="headbuttonz">
            <HeadButtons
              activeForm={activeForm}
              setActiveForm={setActiveForm}
            />
          </div>
          <div className="box">
            {activeForm === "flights" && <SearchFlights />}

            {!isMobile && activeForm === "airlineInfo" && <SearchAirlines />}
            {!isMobile && activeForm === "documents" && <SearchDocuments />}
            {!isMobile && activeForm === "services" && <SearchServices />}
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchComponent;
