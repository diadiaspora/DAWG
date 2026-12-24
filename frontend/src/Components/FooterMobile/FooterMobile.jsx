import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Map,
  NotebookPen,
  ShoppingBag,
  UserRound,
  SquarePlus,
} from "lucide-react";
import "./FooterMobile.css";

const FooterMobile = ({ user }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let hideTimer;

    const handleScroll = () => {
      clearTimeout(hideTimer);

      if (window.scrollY <= 50) {
        setVisible(false);
        return;
      }

      setVisible(true);

      hideTimer = setTimeout(() => {
        setVisible(false);
      }, 2500);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <footer className={`footerMobile ${visible ? "visible" : ""}`}>
      <div className="footerMobileContent">
        <Link to="/" className="footerMobileItem">
          <img src="/White Dawg.svg" alt="Home" />
          <span>Home</span>
        </Link>

        <Link to="/plans" className="footerMobileItem">
          <Map size={28} />
          <span>Plan</span>
        </Link>

        <Link to="/allposts" className="footerMobileItem">
          <SquarePlus size={28} />
          <span>Post</span>
        </Link>

        <Link to="/marketplace" className="footerMobileItem">
          <ShoppingBag size={28} />
          <span>Shop</span>
        </Link>

        <Link to={user ? "/profiles/" : "/login"} className="footerMobileItem">
          <UserRound size={28} />
          <span>Profile</span>
        </Link>
      </div>
    </footer>
  );
};

export default FooterMobile;
