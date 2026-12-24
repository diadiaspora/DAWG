import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import * as authService from "../../services/authService";
import GoogleSignInButton from "../../Components/GoogleSignInButton/GoogleSignInButton";
import "./LoginPage.css";

export default function LogInPage({ setUser }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [searchParams] = useSearchParams();
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const section = cardRef.current?.closest("section");
    if (!section) return;

    const prev = {
      display: section.style.display,
      justifyContent: section.style.justifyContent,
      alignItems: section.style.alignItems,
      padding: section.style.padding,
      width: section.style.width,
      maxWidth: section.style.maxWidth,
      minWidth: section.style.minWidth,
    };

    section.style.display = "block";
    section.style.justifyContent = "initial";
    section.style.alignItems = "initial";
    section.style.padding = "0 16px";
    section.style.width = "100%";
    section.style.maxWidth = "100%";
    section.style.minWidth = "0";

    return () => {
      section.style.display = prev.display;
      section.style.justifyContent = prev.justifyContent;
      section.style.alignItems = prev.alignItems;
      section.style.padding = prev.padding;
      section.style.width = prev.width;
      section.style.maxWidth = prev.maxWidth;
      section.style.minWidth = prev.minWidth;
    };
  }, []);

  useEffect(() => {
    if (searchParams.get("verified") === "true") {
      setSuccessMsg("✅ Your account has been verified! Please log in.");
    }
  }, [searchParams]);

  async function handleSubmit(evt) {
    evt.preventDefault();
    try {
      const user = await authService.logIn(formData);
      setUser(user);
      window.location.assign("/");
    } catch (err) {
      console.error("Login error:", err);
      if (err.response?.data?.message?.toLowerCase().includes("verify")) {
        setErrorMsg("Your account is not verified. Please check your email.");
      } else {
        setErrorMsg("Log In Failed - Try Again");
      }
    }
  }

  function handleChange(evt) {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
    setErrorMsg("");
    setSuccessMsg("");
  }

  return (
    <div className="screen">
      <div
        ref={cardRef}
        style={{
          borderStyle: "solid",
          borderWidth: "1px",
          borderColor: "#d3d3d3",
          borderRadius: "50px",
          padding: "24px",
          maxWidth: "400px",
          width: "100%",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
        className="login"
      >
        <h2
          style={{
            marginBottom: "12px",
            marginTop: "0px",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "800",
            fontSize: "18px",
            textAlign: "center",
          }}
        >
          Login and start planning!
        </h2>

        {successMsg && (
          <p style={{ color: "green", marginBottom: "16px" }}>{successMsg}</p>
        )}

        {errorMsg && (
          <p style={{ color: "red", marginBottom: "16px" }}>{errorMsg}</p>
        )}

        <form
          autoComplete="off"
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />

          <label className="label" style={{ marginTop: "16px" }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />

          <button
            type="submit"
            style={{
              height: "44px",
              borderRadius: "50px",
              marginTop: "42px",
              backgroundColor: "#1E3769",
              borderWidth: "0px",
              color: "#fff",
            }}
          >
            LOG IN
          </button>
        </form>

        <hr style={{ marginTop: "16px" }} />

        <div style={{ display: "flex", justifyContent: "center" }}>
          <GoogleSignInButton setUser={setUser} />
        </div>
        <div className="signup-prompt">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}
