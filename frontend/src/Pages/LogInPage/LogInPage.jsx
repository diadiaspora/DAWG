import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import * as authService from "../../services/authService";
import GoogleSignInButton from "../../Components/GoogleSignInButton/GoogleSignInButton";
import "./LoginPage.css";

export default function LogInPage({ setUser }) {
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
    setFormData({
      ...formData,
      [evt.target.name]: evt.target.value,
    });
    setErrorMsg("");
    setSuccessMsg("");
  }

  return (
    <div className="frame">
      <div className="login">
        <h2 className="login-heading">Login and start planning!</h2>

        {successMsg && <p className="login-success">{successMsg}</p>}

        {errorMsg && <p className="login-error">{errorMsg}</p>}

        <form autoComplete="off" onSubmit={handleSubmit}>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />

          <label className="label login-password-label">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />

          <button type="submit" className="login-button">
            LOG IN
          </button>
        </form>

        <hr className="login-divider" />

        <div className="login-google">
          <GoogleSignInButton setUser={setUser} />
        </div>

        <div className="signup-prompt">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>
    </div>
  );
}
