import "./HootForm.css";
import GiphyPicker from "../GiphyPicker/GiphyPicker";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const HootForm = (props) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    category: "General",
    gifUrl: "",
  });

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
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          backgroundColor: "#57B6CC",
          borderRadius: "50px",
          paddingTop: "24px",
          paddingLeft: "12px",
          paddingRight: "12px",
          height: "100%",
          paddingBottom: "24px",
        }}
      >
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
        <select
          required
          name="category"
          id="category-input"
          value={formData.category}
          onChange={handleChange}
          className="custom-dropdown"
        >
          <option value="General">General</option>
          <option value="Airlines">Airlines</option>
          <option value="Argentina">Argentina</option>
          <option value="Australia">Australia</option>
          <option value="Bali">Bali</option>
          <option value="Berlin">Berlin</option>
          <option value="Brazil">Brazil</option>
          <option value="Canada">Canada</option>
          <option value="Chile">Chile</option>
          <option value="Colombia">Colombia</option>
          <option value="Costa Rica">Costa Rica</option>
          <option value="Egypt">Egypt</option>
          <option value="France">France</option>
          <option value="Greece">Greece</option>
          <option value="Guatemala">Guatemala</option>
          <option value="India">India</option>
          <option value="Italy">Italy</option>
          <option value="Mexico">Mexico</option>
          <option value="New Zealand">New Zealand</option>
          <option value="Peru">Peru</option>
          <option value="Philippines">Philippines</option>
          <option value="South Africa">South Africa</option>
          <option value="Spain">Spain</option>
          <option value="Thailand">Thailand</option>
          <option value="United Kingdom">United Kingdom</option>
          <option value="USA">USA</option>
          <option value="LGBTQ">LGBTQ</option>
          <option value="BIPOC">BIPOC</option>
        </select>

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
