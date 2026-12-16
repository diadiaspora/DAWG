import { useState, useEffect, useRef } from "react";
import * as profileService from "../../services/profileService";
import { LiaUserEditSolid } from "react-icons/lia";

import "./ProfileForm.css";

export default function ProfileForm({ profile, setProfile, user }) {
  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState("");
  const [nameStatus, setNameStatus] = useState("");
  const [avatarStatus, setAvatarStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const avatarImageRef = useRef();

  useEffect(() => {
    if (profile) {
      setName(profile.username || "");
    }
  }, [profile]);

  async function saveName() {
    if (name === (profile.username || "")) {
      setEditingName(false);
      return;
    }

    setNameStatus("Saving...");
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("username", name);

      const updated = await profileService.update(profile._id, formData);

      setProfile(updated);
      setEditingName(false);
      setNameStatus("Saved");
    } catch (err) {
      setErrorMsg("Couldn't save name. Please try again.");
      setNameStatus("");
      console.error(err);
    }
  }

  async function handleAvatarChange(evt) {
    const file = evt.target.files[0];

    if (!file) return;

    setAvatarStatus("Uploading...");
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      const updated = await profileService.update(profile._id, formData);

      setProfile(updated);
      setAvatarStatus("Saved");
    } catch (err) {
      setErrorMsg("Couldn't upload picture. Please try again.");
      setAvatarStatus("");
      console.error(err);
    }

    evt.target.value = "";
  }

  if (!profile) return <div>Loading...</div>;

  return (
    <section
      style={{
        width: "auto",
        marginLeft: "0px",
        padding: "0px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "12px",
        backgroundColor: "transparent",
        border: "none",
      }}
    >
      {/* PROFILE PICTURE */}

      <div
        style={{
          position: "relative",
          width: "50px",
          height: "50px",
          flexShrink: 0,
          cursor: "pointer",
          overflow: "hidden",
        }}
        onClick={() => avatarImageRef.current.click()}
      >
        {profile.avatar ? (
          <img
            src={profile.avatar}
            alt="Profile"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
              position: "absolute",
              top: 0,
              left: 0,
            }}
          />
        ) : (
          <div
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              backgroundColor: "#F2F4F7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #BCC7D4",
              boxSizing: "border-box",
            }}
          >
            <LiaUserEditSolid size={40} color="#1E3769" />
          </div>
        )}

        {/* EDIT BADGE */}

        <div
          style={{
            position: "absolute",
            bottom: "-3px",
            right: "-3px",
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            backgroundColor: "#1E3769",
            border: "2px solid white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "18px",
            fontWeight: "bold",
            lineHeight: 1,
            boxSizing: "border-box",
          }}
        >
          +
        </div>

        <input
          id="avatar-upload"
          name="avatar"
          type="file"
          accept=".png,.gif,.jpg,.jpeg"
          ref={avatarImageRef}
          onChange={handleAvatarChange}
          style={{ display: "none" }}
        />
      </div>

      {avatarStatus && <span style={{ fontSize: "11px" }}>{avatarStatus}</span>}

      {/* NAME */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
        }}
      >
        {editingName ? (
          <input
            autoFocus
            name="username"
            value={name}
            onChange={(evt) => setName(evt.target.value)}
            onBlur={saveName}
            onKeyDown={(evt) => {
              if (evt.key === "Enter") {
                evt.preventDefault();
                evt.currentTarget.blur();
              }
            }}
            style={{
              width: "100%",
              height: "40px",
              backgroundColor: "#F2F4F7",
              border: "1px solid #BCC7D4",
              borderRadius: "4px",
              boxSizing: "border-box",
            }}
          />
        ) : (
          <div
            onClick={() => {
              setName(profile.username || "");
              setEditingName(true);
              setNameStatus("");
            }}
            style={{
              fontSize: "36px",
              fontWeight: "bold",
              cursor: "pointer",
              textDecoration: profile.username ? "none" : "underline",
              overflowWrap: "anywhere",
            }}
          >
            {profile.username || "Your Name"}
          </div>
        )}

        {nameStatus && <span style={{ fontSize: "11px" }}>{nameStatus}</span>}
      </div>

      {errorMsg && <p className="error-message">{errorMsg}</p>}
    </section>
  );
}
