import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUp } from "../../services/authService";
import GoogleSignInButton from "../../Components/GoogleSignInButton/GoogleSignInButton";
import "./SignUpPage.css";

export default function SignUpPage({ setUser }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function handleChange(evt) {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
    setErrorMsg("");
  }

  async function handleSubmit(evt) {
    evt.preventDefault();
    setLoading(true);

    try {
      const user = await signUp(formData);
      setUser(user);
      navigate("/");
    } catch (err) {
      console.log("Signup failed:", err);
      setErrorMsg("Sign Up Failed - Try Again");
    } finally {
      setLoading(false);
    }
  }

  const disable = formData.password !== formData.confirm || loading;

  return (
    <div className="">
      <div style={{ display: "flex" }}></div>

      <div
        style={{
          borderStyle: "solid",
          borderWidth: "1px",
          borderColor: "#d3d3d3",
          borderRadius: "50px",
          padding: "24px",
          maxWidth: "400px",
          width: "100%",
          height: "100%",
        }}
        className="signup"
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
          Sign Up!
        </h2>

        <form
          autoComplete="off"
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column" }}
        >
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="input-field"
          />

          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />

          <label className="label">Confirm</label>
          <input
            type="password"
            name="confirm"
            value={formData.confirm}
            onChange={handleChange}
            required
            className="input-field"
          />

          <button
            type="submit"
            disabled={disable}
            style={{
              height: "44px",
              borderRadius: "50px",
              marginTop: "24px",
              backgroundColor: "#1E3769",
              borderWidth: "0px",
            }}
          >
            {loading ? "Signing Up..." : "SIGN UP"}
          </button>
        </form>

        <p className="error-message">&nbsp;{errorMsg}</p>

        <hr style={{ marginTop: "16px" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            paddinLeft: "24px",
          }}
        >
          <GoogleSignInButton setUser={setUser} />
        </div>
        <div className="signup-prompt">
          Already have an account? <a href="/login">Log In</a>
        </div>
      </div>
    </div>
  );
}
