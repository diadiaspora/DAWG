import { useEffect, useState } from "react";
import * as petService from "../../services/petService";
import "./UserPets.css";

export default function UsersPets({ user, pets, setPets }) {
  const [loading, setLoading] = useState(true);
  const [editingPet, setEditingPet] = useState(false);
  const [petName, setPetName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    fetchPets();
  }, []);

  async function fetchPets() {
    try {
      const petList = await petService.index();
      setPets(Array.isArray(petList) ? petList : []);
    } catch (err) {
      console.error("Error fetching pets:", err);
      setErrorMsg("Couldn't load your pet.");
    } finally {
      setLoading(false);
    }
  }

  async function savePetName() {
    const trimmedName = petName.trim();

    if (!trimmedName) {
      setEditingPet(false);
      return;
    }

    try {
      setErrorMsg("");

      const formData = new FormData();
      formData.append("petName", trimmedName);

      let savedPet;

      if (pets.length > 0) {
        savedPet = await petService.update(pets[0]._id, formData);
      } else {
        savedPet = await petService.create(formData);
      }

      console.log("Saved pet:", savedPet);

      setPets([savedPet]);
      setPetName(savedPet.petName || trimmedName);
      setEditingPet(false);
    } catch (err) {
      console.error("Error saving pet name:", err);
      setErrorMsg(err.message || "Couldn't save pet name. Please try again.");
    }
  }

  if (loading) return <div>Loading...</div>;

  const pet = pets[0];

  return (
    <div className="pets-container">
      <div className="pets-row">
        <div className="pets-content">
          {editingPet ? (
            <input
              autoFocus
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              onBlur={savePetName}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }

                if (e.key === "Escape") {
                  setEditingPet(false);
                  setPetName(pet?.petName || "");
                }
              }}
              placeholder="Enter pet name"
              className="pet-name-input"
            />
          ) : (
            <div
              onClick={() => {
                setPetName(pet?.petName || "");
                setEditingPet(true);
                setErrorMsg("");
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="pet-name"
              style={{
                textDecoration: pet?.petName ? "none" : "underline",
                color: isHovered ? "#197F97" : "#1E3769",
              }}
            >
              {pet?.petName || "Your Dog"}
            </div>
          )}
        </div>
      </div>

      {errorMsg && <p className="error-message">{errorMsg}</p>}
    </div>
  );
}
