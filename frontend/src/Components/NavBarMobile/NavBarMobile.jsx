import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { logOut } from "../../services/authService";
import { IoStorefrontSharp } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { useStoreCart } from "../../context/StoreCartContext";
import "./NavBarMobile.css";
import { GiHamburgerMenu } from "react-icons/gi";

export default function NavBarMobile({ user, setUser, profile }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const { itemCount } = useStoreCart();

  const avatarSrc = profile?.avatar || "https://i.ibb.co/5x5Td7ks/av-1.png";

  function handleLogOut() {
    logOut();
    setUser(null);
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <nav className="NavBarMobile" style={{ backgroundColor: "#57B6CC" }}>
        <div
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{
            marginLeft: "16px",
            marginTop: "0px",
            cursor: "pointer",
            width: "33%",
          }}
        >
          <img src="/DawgLogo.png" style={{ width: "100px" }} />
          {/* <GiHamburgerMenu style={{ fontSize: "28px", color: "#1E3769" }} /> */}
        </div>
        <div style={{ width: "20%" }}></div>
        <div className="nav-icons" style={{ width: "33%" }}>
          <NavLink
            to="/cart"
            className="mobile-cart-link"
            onClick={() => setMenuOpen(false)}
          >
            <PiShoppingCartSimpleFill className="mobile-cart-icon" />

            {itemCount > 0 && (
              <span className="mobile-cart-count">{itemCount}</span>
            )}
          </NavLink>
        </div>
        <div className="nav-scoop"></div>
      </nav>

      {menuOpen && (
        <div ref={menuRef} className="mobile-dropdown-menu">
          {user ? (
            <>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>

              <NavLink to="/plans" onClick={() => setMenuOpen(false)}>
                Plan
              </NavLink>

              <NavLink to="/mobileposts" onClick={() => setMenuOpen(false)}>
                Posts
              </NavLink>

              <NavLink to="/marketplace" onClick={() => setMenuOpen(false)}>
                Shop
              </NavLink>

              <NavLink to="/profiles/" onClick={() => setMenuOpen(false)}>
                Profile
              </NavLink>

              <Link
                to="/"
                onClick={() => {
                  handleLogOut();
                  setMenuOpen(false);
                }}
              >
                Log Out
              </Link>
            </>
          ) : (
            <>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>

              <NavLink to="/plans" onClick={() => setMenuOpen(false)}>
                Plan
              </NavLink>

              <NavLink to="/mobileposts" onClick={() => setMenuOpen(false)}>
                Posts
              </NavLink>
              <NavLink to="/marketplace" onClick={() => setMenuOpen(false)}>
                Shop
              </NavLink>

              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Log In
              </Link>

              <Link to="/signup" onClick={() => setMenuOpen(false)}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </>
  );
}
