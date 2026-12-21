import "./Footer.css";
import { Link } from "react-router-dom";

const socialLinks = {
  instagram: "",
  facebook: "",
  pinterest: "",
  linkedin: "",
};

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-main">
        <div className="footer-links">
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/airlines">About</Link>
            <Link to="/documents">Plan</Link>
            <Link to="/services">Post</Link>
            <Link to="/plans">LQBTQ BIPOC</Link>
          </div>

          {/* <div className="footer-column">
            <h3>Community</h3>
            <Link to="/hoots">Hoots</Link>
            <Link to="/pets">Pet Profiles</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/blogs">Blog</Link>
            <Link to="/marketplace">Marketplace</Link>
          </div> */}

          {/* <div className="footer-column">
            <h3>About</h3>
            <Link to="/about">About DAWG</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/affiliate-disclosure">Affiliate Disclosure</Link>
          </div> */}
        </div>
        <div className="footer-about">
          {/* <img src="/DawgLogo.png" alt="DAWG" className="footer-logo" /> */}
          {/* <p className="footer-tagline">Travel better. Travel together.</p> */}

          <h3>We are a community.</h3>
          <p style={{ marginTop: "-8px" }}>
            We want everyone to know everything about traveling safely with
            their pet.
          </p>

          <h3 style={{ marginTop: "12px" }}>
            Have you traveled with your pet?
          </h3>
          <p style={{ marginTop: "-8px" }}>
            Share your experiences, recommendations, and advice with the
            community.
          </p>
          <button
            className="button"
            style={{ width: "100%", marginTop: "24px" }}
          >
            Make a Post
          </button>
          {/* <p className="footer-contact">
            <strong>Contact Us:</strong>{" "}
            <a href="mailto:dia.diaspora@gmail.com">dia.diaspora@gmail.com</a>
          </p> */}
          {/* <button className="button"> Contact Us</button> */}
        </div>
        <div
          className="footer-about"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* <button className="button">Message Us</button> */}
          <button
            data-tally-open="o9AxMN"
            data-tally-layout="modal"
            data-tally-emoji-text="👋"
            data-tally-emoji-animation="wave"
            className="button"
          >
            Message Us
          </button>
          <div style={{ marginTop: "12px", fontWeight: "700" }} v>
            hello@dawgtravel.app
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "24px",
              marginTop: "12px",
            }}
          >
            <img src="/Frame 835.png" alt="DAWG" className="footer-logo" />
            <img src="/Frame 836.png" alt="DAWG" className="footer-logo" />
            <img src="/Frame 837.png" alt="DAWG" className="footer-logo" />
            <img src="/Frame 838.png" alt="DAWG" className="footer-logo" />
          </div>

          <div style={{ marginTop: "12px", fontWeight: "700" }}>
            Download the App
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>© {new Date().getFullYear()} DAWG. All rights reserved.</p>
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>Affiliate Disclosure</p>

          {/* <div className="footer-socials">
            <a
              href={socialLinks.instagram || undefined}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href={socialLinks.facebook || undefined}
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
            <a
              href={socialLinks.pinterest || undefined}
              target="_blank"
              rel="noreferrer"
            >
              Pinterest
            </a>
            <a
              href={socialLinks.linkedin || undefined}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:dia.diaspora@gmail.com">Gmail</a>
          </div> */}
        </div>

        {/* <div className="footer-community">
          Everyone has their own unique experience.{" "}
          <Link to="/hoots">Share yours with the DAWG community.</Link>{" "}
          Celebrate diverse travelers through our BIPOC and LGBTQ+ community.
        </div> */}
      </div>
    </footer>
  );
}
