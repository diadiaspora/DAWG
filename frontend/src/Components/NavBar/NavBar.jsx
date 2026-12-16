import { NavLink, Link } from "react-router-dom";
import { logOut } from "../../services/authService";
import NavBarMobile from "../NavBarMobile/NavBarMobile";
import CustomCartDropdown from "../CustomCartDropdown/CustomCartDropdown";
import "./NavBar.css";

export default function NavBar({ user, setUser, profile }) {
  function handleLogOut() {
    logOut();
    setUser(null);
  }

const defaultAvatar =
  "/account_circle_24dp_1E3769_FILL0_wght400_GRAD0_opsz24.svg";

const hasUploadedAvatar =
  profile?.avatar && profile.avatar !== "https://i.ibb.co/bgQM3cM2/Vector.png";

const avatarSrc = hasUploadedAvatar ? profile.avatar : defaultAvatar;

  return (
    <>
      {/* Desktop Nav */}
      <nav className="NavBar">
        <div className="navbar-container">
          <a href="/" className="logo-link">
            Download the App
          </a>
          <div className="navbar-links">
            {user ? (
              <>
                <Link to="/" onClick={handleLogOut}>
                  Sign Out
                </Link>
                <NavLink to="/profiles/">
                  <img
                    src={avatarSrc}
                    className={`avatar ${hasUploadedAvatar ? "uploaded-avatar" : "default-avatar"}`}
                    alt="User Avatar"
                  />
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/login">Log In</NavLink>
                <NavLink to="/signup">Sign Up</NavLink>
                <span>
                  <img
                    src="/account_circle_24dp_1E3769_FILL0_wght400_GRAD0_opsz24.svg"
                    alt="Guest Icon"
                  />
                </span>
              </>
            )}
          </div>
        </div>
      </nav>
      <nav className="NavBarTwo">
        <div className="navbar-container-two">
          <a href="/" className="logo-link">
            <img
              src="/DawgLogo.png"
              className="dogmoney"
              alt="dog logo with money eyes"
            />
          </a>
          <div className="navbar-links">
            {user ? (
              <>
                <NavLink to="/plans">Plan</NavLink>
                <NavLink to="/allposts">Posts</NavLink>
                <NavLink to="/marketplace">Shop</NavLink>
              </>
            ) : (
              <>
                <NavLink to="/plans">Plan</NavLink>
                <NavLink to="/allposts">Posts</NavLink>
                <NavLink to="/marketplace">Shop</NavLink>
              </>
            )}
            <CustomCartDropdown />
          </div>
        </div>
      </nav>

      <NavBarMobile user={user} setUser={setUser} profile={profile} />
    </>
  );
}
