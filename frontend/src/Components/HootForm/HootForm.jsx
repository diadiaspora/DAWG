import "./HootForm.css";
import GiphyPicker from "../GiphyPicker/GiphyPicker";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const HootForm = (props) => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [categoryFocused, setCategoryFocused] = useState(false);
  const [categoryLoading, setCategoryLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories");
        if (!response.ok) throw new Error("Failed to fetch categories");

        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error("Error loading categories:", err);
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const [formData, setFormData] = useState({
    title: "",
    text: "",
    category: "General",
    gifUrl: "",
  });

  const handleAddCategory = async () => {
    const name = newCategory.trim();

    if (!name) return;

    try {
      const response = await fetch("/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        throw new Error("Failed to create category");
      }

      const savedCategory = await response.json();

      setCategories((prev) => {
        const alreadyExists = prev.some(
          (category) =>
            category.normalizedName === savedCategory.normalizedName,
        );

        if (alreadyExists) return prev;

        return [...prev, savedCategory].sort((a, b) =>
          a.name.localeCompare(b.name),
        );
      });

      setFormData((prev) => ({
        ...prev,
        category: savedCategory.name,
      }));

      setNewCategory("");
      setCategoryFocused(false);
    } catch (err) {
      console.error("Error adding category:", err);
    }
  };
  
  const [gifResetKey, setGifResetKey] = useState(0);
  
  const [successMessage, setSuccessMessage] = useState("");
  const hasLink = /(https?:\/\/[^\s]+|www\.[^\s]+)/i.test(formData.text);

  const handleChange = (evt) => {
    setFormData({ ...formData, [evt.target.name]: evt.target.value });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setSuccessMessage("");
    console.log("formData", formData);

    try {
      const createdHoot = await props.handleAddHoot(formData);
      setFormData({
        title: "",
        text: "",
        category: "General",
        gifUrl: "",
      });

     setSuccessMessage("Post submitted successfully!");

     setTimeout(() => {
       setSuccessMessage("");
     }, 10000);

      setGifResetKey((prev) => prev + 1);

      requestAnimationFrame(() => {
        navigate(`/hoots/${createdHoot._id}`);
      });
    } catch (err) {
      console.error("Error submitting hoot:", err);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit} className="hootform">
        <p
          style={{
            marginBottom: "0px",
            marginTop: "0px",
            fontFamily: "Manrope, sans-serif",
            fontWeight: "800",
            fontSize: "18px",
          }}
        >
          Create a Post
        </p>

        <label htmlFor="title-input" className="label">
          Title
        </label>
        <input
          required
          type="text"
          name="title"
          id="title-input"
          value={formData.title}
          onChange={handleChange}
          className="custom-input"
        />

        <label htmlFor="text-input" className="label">
          Text
        </label>
        <textarea
          required
          name="text"
          id="text-input"
          value={formData.text}
          onChange={handleChange}
          className="custom-input-text"
        />
        {hasLink && (
          <p
            style={{
              color: "#57B6CC",
              fontSize: "12px",
              fontFamily: "Manrope, sans-serif",
              marginTop: "6px",
            }}
          >
            <span>✓</span> Link detected in your post
          </p>
        )}

        <label htmlFor="category-input" className="label">
          Category
        </label>

        <div className="category-input-wrapper">
          <input
            type="text"
            id="category-input"
            className="custom-dropdown"
            placeholder={
              categoryLoading
                ? "Loading categories..."
                : "Search or create a category"
            }
            value={categoryFocused ? newCategory : formData.category}
            onChange={(e) => setNewCategory(e.target.value)}
            onFocus={() => {
              setCategoryFocused(true);
              setNewCategory("");
            }}
            onBlur={() => {
              setCategoryFocused(false);
            }}
            required
          />

          {newCategory.trim() &&
            !categories.some(
              (category) =>
                category.name.toLowerCase() ===
                newCategory.trim().toLowerCase(),
            ) && (
              <button
                type="button"
                onClick={handleAddCategory}
                className="add-category-button"
              >
                + Create "{newCategory.trim()}"
              </button>
            )}

          <div className="category-options">
            {categories
              .filter((category) =>
                category.name.toLowerCase().includes(newCategory.toLowerCase()),
              )
              .map((category) => (
                <button
                  type="button"
                  key={category._id}
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      category: category.name,
                    }));
                    setNewCategory("");
                  }}
                >
                  {category.name}
                </button>
              ))}
          </div>
        </div>

        <GiphyPicker
          resetKey={gifResetKey}
          onSelect={(url) => setFormData({ ...formData, gifUrl: url })}
        />

        {/* {formData.gifUrl && (
          <div style={{ marginTop: "12px" }}>
            <img
              src={formData.gifUrl}
              alt="Selected GIF"
              style={{
                maxWidth: "100%",
                borderRadius: "6px",
                boxShadow: "0 0 6px rgba(0,0,0,0.15)",
              }}
            />
          </div>
        )} */}

        <button
          type="submit"
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#FFFFFF";
            e.currentTarget.style.color = "#1E3769";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#1E3769";
            e.currentTarget.style.color = "#FFFFFF";
          }}
          style={{
            backgroundColor: "#1E3769",
            height: "44px",
            border: "2px solid #1e3769",
            color: "#fff",
            borderRadius: "50px",
            marginTop: "0px",
            fontFamily: "Manrope, sans-serif",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "700",
          }}
        >
          Submit
        </button>
        {successMessage && (
          <p
            style={{
              textAlign: "center",
              color: "#197F97",
              fontFamily: "Manrope, sans-serif",
              fontWeight: "700",
              marginTop: "12px",
            }}
          >
            {successMessage}
          </p>
        )}
      </form>
    </main>
  );
};

export default HootForm;
