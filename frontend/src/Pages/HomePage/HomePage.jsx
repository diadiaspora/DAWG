import Header from "../../Components/Header/Header.jsx";
import SearchComponent from "../../Components/SearchComponent/SearchComponent.jsx";
import Gallery from "../../Components/Gallery/Gallery.jsx";
import MarketplaceWrapper from "../../Components/MarketplaceWrapper/MarketplaceWrapper.jsx";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BlogsComponent from "../../Components/BlogsComponent/BlogsComponent";
import * as hootService from "../../services/hootService";
import HootFeature from "../../Components/HootFeature/HootFeature";
import HootLongList from "../../Components/HootLongList/HootLongList";
import FlightMobile from "../../Components/FlightMobile/FlightMobile";
import HeaderCarousel from "../../Components/HeaderCarousel/HeaderCarousel";
import MobileCarousel from "../../Components/MobileCarousel/MobileCarousel";
import Destinations from "../../Components/Destinations/Destinations";
import Feature from "../../Components/Feature/Feature";
import Seperator from "../../Components/Seperator/Seperator";
import CustomMarketplace from "../../Components/CustomMarketplace/CustomMarketplace";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./HomePage.css";

export default function HomePage({ user, setUser, hoots, setHoots }) {
  const navigate = useNavigate();
  const handleAddHoot = async (newHootData) => {
    const createdHoot = await hootService.create(newHootData);
    console.log("New hoot created:", createdHoot);
    navigate("/");
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://affiliate.klook.com/widget/fetch-iframe-init.js";
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <section className="home">
        <div className="page-container">
          <div
            className="mobileCarousel"
            style={{ marginBottom: "0px", marginTop: "20px" }}
          >
            <MobileCarousel />
          </div>
          <div className="header-wrapper">
            <Header user={user} setUser={setUser} />
          </div>
          {/* <div className="mobile-only flight-wrapper">
            <div>
              <FlightMobile />
            </div>
          </div> */}
          <SearchComponent />
        </div>

        <div className="wide-home">
          <main className="mainly-home">
            <div
              className="mobile-dog"
              style={{
                width: "380px",
                marginTop: "0px",
                marginBottom: "0px",
              }}
            >
              <div>
                <img src="/lab.png" className="dog-mobile" alt="labrador" />
              </div>
              <div>
                <img src="/shitzu.png" className="dog-mobile" alt="shitzu" />
              </div>
              <div>
                <img
                  src="/terrier.png"
                  className="dog-mobile"
                  alt="terrier"
                  style={{ marginTop: "30.5px" }}
                />
              </div>
            </div>
            {/* <div className="mobile-text-tea" style={{ marginBottom: "40px" }}>
              <h2>Everything You Need</h2>
              <button
                style={{
                  backgroundColor: "#4AA692",
                  borderWidth: "0px",
                  borderRadius: "7px",
                  color: "#000000",
                  fontSize: "14px",
                  height: "34px",
                  width: "80px",
                  padding: "5px",
                  marginTop: "0px",
                  marginBottom: "0px",
                }}
              >
                Shop
              </button>
            </div>
            <MarketplaceWrapper /> */}

            <div
              className="mobile-dog"
              style={{
                width: "380px",
                marginTop: "18px",
                marginBottom: "0px",
              }}
            >
              <div>
                <img src="/lab.png" className="dog-mobile" alt="labrador" />
              </div>
              <div>
                <img src="/shitzu.png" className="dog-mobile" alt="shitzu" />
              </div>
              <div>
                <img
                  src="/terrier.png"
                  className="dog-mobile"
                  alt="terrier"
                  style={{ marginTop: "30.5px" }}
                />
              </div>
            </div>

            <div className="mobile-text" style={{ marginBottom: "10px" }}>
              <h2>Besties</h2>
              <button
                style={{
                  backgroundColor: "#4AA692",
                  borderWidth: "0px",
                  borderRadius: "7px",
                  color: "#000000",
                  fontSize: "14px",
                  height: "34px",
                  width: "100px",
                  padding: "5px",
                  marginTop: "0px",
                  marginBottom: "0px",
                }}
              >
                Post Your Pet
              </button>
            </div>
            <div className="seperator">
              If you dont know where your going, go with your dawg
            </div>
            <Feature />
            <Gallery />
            <div className="signup-links">
              <a href="/signup">Sign Up</a>
              <div style={{ marginLeft: "-18px", marginRight: "-12px" }}>,</div>
              <a href="/login">Sign In</a>
              <div style={{ marginLeft: "-18px", marginRight: "-12px" }}>,</div>
              <a href="/share-picture">Share a Picture</a>
            </div>

            <div className="seperator">
              If you dont know what to buy, buy something for your dawg.
            </div>
            <CustomMarketplace />
            <div className="signup-links">
              <a href="/signup">Shop All</a>
      
            </div>

            <div className="seperator">
              If you dont know what to say, talk about your dawg
            </div>
            <HootFeature
              hoots={hoots}
              user={user}
              setHoots={setHoots}
              handleAddHoot={handleAddHoot}
            />

            <div
              className="mobile-dog"
              style={{
                width: "380px",
                marginTop: "18px",
                marginBottom: "0px",
              }}
            >
              <div>
                <img src="/lab.png" className="dog-mobile" alt="labrador" />
              </div>
              <div>
                <img src="/shitzu.png" className="dog-mobile" alt="shitzu" />
              </div>
              <div>
                <img
                  src="/terrier.png"
                  className="dog-mobile"
                  alt="terrier"
                  style={{ marginTop: "30.5px" }}
                />
              </div>
            </div>
            <div className="mobile-text-tea">
              <h2>Heres What Everyone's Saying</h2>
              <button
                style={{
                  backgroundColor: "red",
                  borderWidth: "0px",
                  borderRadius: "7px",
                  color: "#000000",
                  fontSize: "14px",
                  height: "34px",
                  width: "80px",
                  padding: "5px",
                  marginTop: "0px",
                  marginBottom: "0px",
                }}
              >
                Post
              </button>
            </div>

            <HootLongList
              user={user}
              setUser={setUser}
              hoots={hoots}
              setHoots={setHoots}
              handleAddHoot={handleAddHoot}
            />

            <div
              className="mobile-dog"
              style={{
                width: "380px",
                marginTop: "0px",
                marginBottom: "0px",
              }}
            >
              <div>
                <img src="/lab.png" className="dog-mobile" alt="labrador" />
              </div>
              <div>
                <img src="/shitzu.png" className="dog-mobile" alt="shitzu" />
              </div>
              <div>
                <img
                  src="/terrier.png"
                  className="dog-mobile"
                  alt="terrier"
                  style={{ marginTop: "30.5px" }}
                />
              </div>
            </div>
            <div className="mobile-text-tea">
              <h2>All the Pet Travel Tea</h2>
              <button
                style={{
                  backgroundColor: "#4AA692",
                  borderWidth: "0px",
                  borderRadius: "7px",
                  color: "#000000",
                  fontSize: "14px",
                  height: "34px",
                  width: "80px",
                  padding: "5px",
                  marginTop: "0px",
                  marginBottom: "0px",
                }}
              >
                View All
              </button>
            </div>
            <div
              className="seperators"
              style={{ marginTop: "24px", marginBottom: "0px" }}
            >
              If you dont know what to do, do it ffor your dawg
            </div>
            <BlogsComponent />
          </main>
        </div>
      </section>
    </>
  );
}
