import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as authService from "../../services/authService";

const GOOGLE_SCRIPT = "https://accounts.google.com/gsi/client";

export default function GoogleSignInButton({ setUser, onSuccess }) {
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    function renderGoogleButton() {
      if (cancelled || !buttonRef.current) return;

      if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
        setError("Google Client ID is missing from the frontend environment.");
        return;
      }

      if (!window.google?.accounts?.id) {
        setError("Google Sign-In could not load. Please refresh the page.");
        return;
      }

      const availableWidth = Math.floor(
        buttonRef.current.getBoundingClientRect().width,
      );

      if (availableWidth <= 0) return;

      buttonRef.current.innerHTML = "";

      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: async (response) => {
          try {
            setError("");

            const user = await authService.googleLogin(response.credential);

            setUser(user);

            if (onSuccess) {
              onSuccess(user);
            } else {
              navigate("/");
            }
          } catch (err) {
            console.error("Google sign-in error:", err);
            setError("Google sign-in failed. Please try again.");
          }
        },
      });

      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        text: "continue_with",
        locale: "en",
        width: availableWidth,
      });
    }

    if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
      setError("Google Client ID is missing from the frontend environment.");
      return;
    }

    if (window.google?.accounts?.id) {
      renderGoogleButton();
    } else {
      let script = document.querySelector(`script[src="${GOOGLE_SCRIPT}"]`);

      if (!script) {
        script = document.createElement("script");
        script.src = GOOGLE_SCRIPT;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      script.addEventListener("load", renderGoogleButton);

      script.addEventListener(
        "error",
        () => {
          if (!cancelled) {
            setError("Unable to load Google's sign-in service.");
          }
        },
        { once: true },
      );

      if (window.google?.accounts?.id) {
        renderGoogleButton();
      }
    }

    return () => {
      cancelled = true;
    };
  }, [setUser, navigate, onSuccess]);

  return (
    <div
      style={{
        marginTop: "12px",
        width: "100%",
        minWidth: 0,
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        ref={buttonRef}
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          minWidth: 0,
          maxWidth: "100%",
          height: "44px",
          boxSizing: "border-box",
        }}
      />

      {error && (
        <p style={{ color: "red", fontSize: "12px", marginTop: "8px" }}>
          {error}
        </p>
      )}
    </div>
  );
}
