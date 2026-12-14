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
        <div className="footer-about">
          <h2 className="footer-logo">DAWG</h2>
          <p className="footer-tagline">Travel better. Travel together.</p>

          <h3>We are a community.</h3>
          <p>
            We want everyone to know everything about traveling safely and
            easily with their pet.
          </p>

          <p>
            Have you traveled with your pet? Share your experiences,
            recommendations, and advice with the DAWG community.
          </p>

          <p className="footer-contact">
            <strong>Contact Us:</strong>{" "}
            <a href="mailto:dia.diaspora@gmail.com">dia.diaspora@gmail.com</a>
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/airlines">Airline Information</Link>
            <Link to="/documents">Travel Documents</Link>
            <Link to="/services">Travel Services</Link>
            <Link to="/plans">Travel Planner</Link>
            <Link to="/destinations">Destinations</Link>
            <Link to="/hotels">Hotels</Link>
          </div>

          <div className="footer-column">
            <h3>Community</h3>
            <Link to="/hoots">Hoots</Link>
            <Link to="/pets">Pet Profiles</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/blogs">Blog</Link>
            <Link to="/marketplace">Marketplace</Link>
          </div>

          <div className="footer-column">
            <h3>About</h3>
            <Link to="/about">About DAWG</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/affiliate-disclosure">Affiliate Disclosure</Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>© {new Date().getFullYear()} DAWG. All rights reserved.</p>

          <div className="footer-socials">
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
          </div>
        </div>

        <div className="footer-community">
          Everyone has their own unique experience.{" "}
          <Link to="/hoots">Share yours with the DAWG community.</Link>{" "}
          Celebrate diverse travelers through our BIPOC and LGBTQ+ community.
        </div>
      </div>
    </footer>
  );
}
