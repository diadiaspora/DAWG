import { useState, useEffect } from "react";
import { Map, NotebookPen, ShoppingBag, UserRound } from "lucide-react";
import "./FooterMobile.css";

const FooterMobile = () => {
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
        <div className="footerMobileItem">
          <img
            src="/White Dawg.svg"
            alt="Home"
          />
          <span>Home</span>
        </div>

        <div className="footerMobileItem">
          <Map size={28} />
          <span>Plan</span>
        </div>

        <div className="footerMobileItem">
          <NotebookPen size={28} />
          <span>Post</span>
        </div>

        <div className="footerMobileItem">
          <ShoppingBag size={28} />
          <span>Shop</span>
        </div>

        <div className="footerMobileItem">
          <UserRound size={28} />
          <span>Profile</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterMobile;
