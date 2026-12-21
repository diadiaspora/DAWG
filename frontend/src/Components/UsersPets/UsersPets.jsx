import { useEffect, useState } from "react";
import * as petService from "../../services/petService";

export default function UsersPets({ user }) {
  const [pets, setPets] = useState([]);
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
      const formData = new FormData();
      formData.append("petName", trimmedName);

      let savedPet;

      if (pets.length > 0) {
        savedPet = await petService.update(pets[0]._id, formData);
        setPets([savedPet]);
      } else {
        savedPet = await petService.create(formData);
        setPets([savedPet]);
      }

      setEditingPet(false);
      setErrorMsg("");
    } catch (err) {
      console.error("Error saving pet name:", err);
      setErrorMsg("Couldn't save pet name. Please try again.");
    }
  }

  if (loading) return <div>Loading...</div>;

  const pet = pets[0];

  return (
    <div
      style={{
        width: "auto",
        minWidth: "max-content",
        marginLeft: "0px",
        overflow: "visible",
      }}
    >
      <div
        style={{
          display: "flex",
          paddingBottom: "16px",
          overflow: "visible",
        }}
      >
        <div
          style={{
            width: "auto",
            minWidth: "max-content",
            height: "80px",
            padding: "0px",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            backgroundColor: "transparent",
            border: "none",
            overflow: "visible",
          }}
        >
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
                }
              }}
              placeholder="Enter pet name"
              style={{
                fontSize: "16px",
                marginTop: "12px",
                width: "auto",
                minWidth: "150px",
                height: "40px",
                backgroundColor: "transparent",
                border: "none",
                borderRadius: "4px",
                boxSizing: "border-box",
              }}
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
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                cursor: "pointer",
                textDecoration: pet?.petName ? "none" : "underline",
                whiteSpace: "nowrap",
                overflow: "visible",
                marginTop: "15px",
                color: isHovered ? "#197F97" : "#1E3769",
                transition: "color 0.2s ease",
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
