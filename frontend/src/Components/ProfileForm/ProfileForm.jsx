import { useState, useEffect, useRef } from "react";
import * as profileService from "../../services/profileService";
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
      console.log("Profile avatar value:", profile.avatar);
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
    <section className="profile-form">
      {/* PROFILE PICTURE */}

      <div
        className="avatar-frame"
        onClick={() => avatarImageRef.current.click()}
      >
        {profile.avatar &&
        profile.avatar !== "https://i.ibb.co/bgQM3cM2/Vector.png" ? (
          <img
            src={profile.avatar}
            alt="Profile"
            className="profile-avatar-image"
          />
        ) : (
          <div className="avatar-placeholder">
            <img
              src="/add_a_photo_24dp_6C6B6B_FILL0_wght400_GRAD0_opsz24.svg"
              alt="Add profile photo"
              className="camera-icon"
            />
          </div>
        )}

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

      {avatarStatus && <span className="avatar-status">{avatarStatus}</span>}

      {/* NAME */}

      <div className="profile-name-container">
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
            placeholder="Enter Your name"
            className="name"
          />
        ) : (
          <div
            className="profile-name"
            onClick={() => {
              setName(profile.username || "");
              setEditingName(true);
              setNameStatus("");
            }}
          >
            {profile.username || "Your Name"}
          </div>
        )}

        {nameStatus && <span className="name-status">{nameStatus}</span>}
      </div>

      {errorMsg && <p className="error-message">{errorMsg}</p>}
    </section>
  );
}
