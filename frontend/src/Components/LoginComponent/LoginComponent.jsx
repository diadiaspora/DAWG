import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import * as authService from "../../services/authService";
import GoogleSignInButton from "../GoogleSignInButton/GoogleSignInButton";
import "./LoginComponent.css";

export default function LoginComponent({ setUser }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [searchParams] = useSearchParams();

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
      setErrorMsg("");
      setSuccessMsg("Successfully logged in!");
    } catch (err) {
      console.error("Login error:", err);
      setErrorMsg(err.message || "Log In Failed - Try Again");
    }
  }

  function handleChange(evt) {
    setFormData({
      ...formData,
      [evt.target.name]: evt.target.value,
    });
    setErrorMsg("");
    setSuccessMsg("");
  }

  return (
    <div
      className="screen"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        marginTop: "0px",
      }}
    >
      <div
        style={{
          borderStyle: "solid",
          borderWidth: "1px",
          borderColor: "#d9d9d9",
          borderRadius: "50px",
          paddingTop: "24px",
          paddingLeft: "24px",
          paddingRight: "24px",
          paddingBottom: "24px",
          maxWidth: "400px",
          width: "310px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <h2 className="loghead">Log In to Start Planning!</h2>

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
            alignItems: "stretch",
            textAlign: "left",
          }}
        >
          <label style={{ marginTop: "24px", marginBottom: "6px" }}>
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
            style={{
              textAlign: "left",
              width: "100%",
              boxSizing: "border-box",
            }}
          />

          <label style={{ marginTop: "24px", marginBottom: "6px" }}>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
            style={{
              textAlign: "left",
              width: "100%",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            style={{
              height: "54px",
              width: "100%",
              borderRadius: "50px",
              marginTop: "24px",
              backgroundColor: "#1E3769",
              borderWidth: "0px",
              color: "#fff",
            }}
          >
            LOG IN
          </button>
        </form>

        <div style={{ margin: "16px 0" }}>
          <span>OR</span>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <GoogleSignInButton setUser={setUser} />
        </div>
      </div>

      <h2 className="sign">
        Don't have an account?{" "}
        <Link to="/signup" className="signup-link">
          Sign Up
        </Link>
      </h2>
    </div>
  );
}
