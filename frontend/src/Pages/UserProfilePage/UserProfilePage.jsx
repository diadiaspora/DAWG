import { useState, useEffect } from "react";
import { IoIosHeart } from "react-icons/io";
import ProfileForm from "../../Components/ProfileForm/ProfileForm.jsx";
import UserCarousel from "../../Components/UserCarousel/UserCarousel.jsx";
import Articles from "../../Components/Articles/Articles.jsx";
import * as profileService from "../../services/profileService";
import SearchComponent from "../../Components/SearchComponent/SearchComponent.jsx";
import Header from "../../Components/Header/Header.jsx";
import { useParams } from "react-router-dom";
import UsersBlogs from "../../Components/UsersBlogs/UsersBlogs";
import UsersPlansShort from "../../Components/UsersPlansShort/UsersPlansShort";
import UsersPets from "../../Components/UsersPets/UsersPets";
import Destinations from "../../Components/Destinations/Destinations.jsx";
import GoogleDrive from "../../Components/GoogleDrive/GoogleDrive.jsx";

import "./UserProfilePage.css";

export default function UserProfilePage({ user }) {
  const [profile, setProfile] = useState(null);
  const [pets, setPets] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const { id } = useParams();

  useEffect(() => {
    profileService.show(id).then(setProfile).catch(console.error);
  }, [id]);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const profileData = await profileService.show(user._id);
        setProfile(profileData);
      } catch (err) {}
    }
    fetchProfile();
  }, [user]);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <section style={{ paddingTop: "0px" }}>
        <div
          className="profilecards"
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <div className="userprofile">
            <ProfileForm
              profile={profile}
              setProfile={setProfile}
              user={user}
            />
          </div>

          {/* HEART AND APOSTROPHE S */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginLeft: "6px",
              marginRight: "6px",
              flexShrink: 0,
            }}
          >
            <IoIosHeart size={36} color="red" />
            <div
              style={{
                fontWeight: "bold",
                fontSize: "24px",
                fontFamily: "Manrope, sans-serif",
                color: "#1E3769",
              }}
            >
              's
            </div>
          </div>

          <div className="userpets">
            <UsersPets user={user} pets={pets} setPets={setPets} />
          </div>
        </div>

        <div style={{ width: "1080px", marginLeft: "0px" }}>
          <UserCarousel user={user} profile={profile} />
        </div>
        <div
          className="seperator"
          style={{ width: "1080px", margin: "0 auto", marginBottom: "24px" }}
        >
          Important Travel Documents
        </div>
        <GoogleDrive />
      </section>
    </>
  );
}
