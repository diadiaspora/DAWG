import { useEffect, useState } from "react";
import * as petService from "../../services/petService";

export default function UsersPets({ user }) {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPetId, setEditingPetId] = useState(null);
  const [petName, setPetName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchPets();
  }, []);

  async function fetchPets() {
    try {
      const petList = await petService.index();
      setPets(petList);
    } catch (err) {
      console.error("Error fetching pets:", err);
    } finally {
      setLoading(false);
    }
  }

  async function savePetName(pet) {
    const trimmedName = petName.trim();

    if (!trimmedName) return;

    if (trimmedName === (pet.petName || "")) {
      setEditingPetId(null);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("petName", trimmedName);

      const updatedPet = await petService.update(pet._id, formData);

      setPets((prev) => prev.map((p) => (p._id === pet._id ? updatedPet : p)));

      setEditingPetId(null);
      setErrorMsg("");
    } catch (err) {
      setErrorMsg("Couldn't save pet name. Please try again.");
      console.error(err);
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
          {pet && editingPetId === pet._id ? (
            <input
              autoFocus
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              onBlur={() => savePetName(pet)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  e.currentTarget.blur();
                }
                if (e.key === "Escape") {
                  setEditingPetId(null);
                }
              }}
              placeholder="Enter pet name"
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                width: "auto",
                minWidth: "150px",
                height: "80px",
                backgroundColor: "transparent",
                border: "none",
                borderRadius: "4px",
               
                boxSizing: "border-box",
              }}
            />
          ) : (
            <div
              onClick={() => {
                if (!pet) return;
                setPetName(pet.petName || "");
                setEditingPetId(pet._id);
                setErrorMsg("");
              }}
              style={{
                fontSize: "36px",
                fontWeight: "bold",
                cursor: pet ? "pointer" : "default",
                textDecoration: pet?.petName ? "none" : "underline",
                whiteSpace: "nowrap",
                overflow: "visible",
                marginTop: "15px"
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
