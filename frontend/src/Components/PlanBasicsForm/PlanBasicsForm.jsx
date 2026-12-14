import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import "./PlanBasicForm.css";
import { useNavigate } from "react-router-dom";
import CalendarFull from "../CalendarFull/CalendarFull.jsx";
import LoginComponent from "../LoginComponent/LoginComponent.jsx";

const countries = [
  ["US", "United States"],
  ["CA", "Canada"],
  ["MX", "Mexico"],
  ["PE", "Peru"],
  ["CL", "Chile"],
  ["AR", "Argentina"],
  ["BR", "Brazil"],
  ["CO", "Colombia"],
  ["EC", "Ecuador"],
  ["CR", "Costa Rica"],
  ["PA", "Panama"],
  ["GB", "United Kingdom"],
  ["IE", "Ireland"],
  ["FR", "France"],
  ["ES", "Spain"],
  ["PT", "Portugal"],
  ["IT", "Italy"],
  ["DE", "Germany"],
  ["NL", "Netherlands"],
  ["BE", "Belgium"],
  ["CH", "Switzerland"],
  ["AT", "Austria"],
  ["GR", "Greece"],
  ["TR", "Turkey"],
  ["HR", "Croatia"],
  ["JP", "Japan"],
  ["CN", "China"],
  ["KR", "South Korea"],
  ["TH", "Thailand"],
  ["VN", "Vietnam"],
  ["PH", "Philippines"],
  ["ID", "Indonesia"],
  ["MY", "Malaysia"],
  ["SG", "Singapore"],
  ["IN", "India"],
  ["AU", "Australia"],
  ["NZ", "New Zealand"],
  ["ZA", "South Africa"],
  ["EG", "Egypt"],
  ["MA", "Morocco"],
  ["KE", "Kenya"],
  ["AE", "United Arab Emirates"],
];

function getFlag(code) {
  return String.fromCodePoint(
    ...[...code].map((char) => 127397 + char.charCodeAt(0)),
  );
}

export default function PlanBasicsForm({ user, setUser }) {
  const [formData, setFormData] = useState({
    month: "",
    day: "",
    year: "",
    country: "",
    city: "",
    notes: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const navigate = useNavigate();

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleDateChange(evt) {
    const date = evt.target.value;

    if (!date) {
      setFormData({
        ...formData,
        month: "",
        day: "",
        year: "",
      });
      return;
    }

    const [year, month, day] = date.split("-");

    setFormData({
      ...formData,
      year,
      month: new Date(year, month - 1).toLocaleString("default", {
        month: "long",
      }),
      day,
    });
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    if (!user) return;

    try {
      const planData = {
        month: formData.month,
        day: formData.day,
        year: formData.year,
        destination: `${getFlag(formData.country)} ${
          countries.find(([code]) => code === formData.country)?.[1] || ""
        }, ${formData.city}`,
        notes: formData.notes,
      };

      const plan = await planService.create(planData);
      navigate(`/plans/${plan._id}`);
    } catch (err) {
      setErrorMsg("Saving Plan Failed");
    }
  }

  return (
    <div
      className="plan-containter"
      style={{
        marginTop: "24px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div>
        <div className="bluehead">
          <div className="seperator">Create a Plan</div>
        </div>

        <form
          className="formula"
          onSubmit={handleSubmit}
          style={{ height: isMobile ? "auto" : "320px" }}
        >
          <div className="destination">
            {isMobile ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                }}
              >
                <label style={{ marginLeft: "0px" }}>Date</label>
                <input
                  type="date"
                  onChange={handleDateChange}
                  style={{
                    borderRadius: "50px",
                    height: "44px",
                    backgroundColor: "#F2F4F7",
                    border: "1px solid #d3d3d3",
                    padding: "0 10px",
                    width: "300px",
                    marginLeft: "12px",
                  }}
                />
              </div>
            ) : (
              <>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label style={{ marginLeft: "0px", width: "180px" }}>
                    Month
                  </label>
                  <select
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    style={{
                      width: "150px",
                      borderRadius: "50px",
                      height: "54px",
                      backgroundColor: "#f9f9f9",
                      border: "1px solid #d3d3d3",
                    }}
                  >
                    <option value="">-- Select Month --</option>
                    {[
                      "January",
                      "February",
                      "March",
                      "April",
                      "May",
                      "June",
                      "July",
                      "August",
                      "September",
                      "October",
                      "November",
                      "December",
                    ].map((month) => (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "-20px",
                  }}
                >
                  <label style={{ marginLeft: "0px" }}>Day</label>
                  <select
                    name="day"
                    value={formData.day}
                    onChange={handleChange}
                    style={{
                      width: "70px",
                      borderRadius: "50px",
                      height: "54px",
                      backgroundColor: "#f9f9f9",
                      border: "1px solid #d3d3d3",
                    }}
                  >
                    <option value="">Day</option>
                    {[...Array(31).keys()].map((d) => (
                      <option key={d + 1} value={d + 1}>
                        {d + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "10px",
                  }}
                >
                  <label style={{ marginLeft: "0px" }}>Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    style={{
                      width: "100px",
                      borderRadius: "50px",
                      height: "54px",
                      backgroundColor: "#f9f9f9",
                      border: "1px solid #d3d3d3",
                    }}
                  >
                    <option value="">Year</option>
                    {[2025, 2026, 2027, 2028].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: "10px",
                flexGrow: 1,
              }}
            >
              <label style={{ marginLeft: "0px" }}>Country</label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  minWidth: "150px",
                  height: "54px",
                  borderRadius: "50px",
                  backgroundColor: "#f9f9f9",
                  border: "1px solid #d3d3d3",
                  padding: "0 14px",
                }}
              >
                <option value="">Select Country</option>
                {countries.map(([code, name]) => (
                  <option key={code} value={code}>
                    {getFlag(code)} {name}
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: "10px",
                flexGrow: 1,
              }}
            >
              <label style={{ marginLeft: "0px" }}>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="destiny"
                placeholder="Enter city"
                required
              />
            </div>
          </div>

          {!isMobile && (
            <div
              style={{
                marginTop: "-22px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <label style={{ marginLeft: "0px" }}>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                style={{
                  width: "698px",
                  borderRadius: "25px",
                  backgroundColor: "#F9f9f9",
                  borderStyle: "solid",
                  borderWidth: "1px",
                  borderColor: "#d3d3d3",
                }}
              />
            </div>
          )}

          <div style={{ textAlign: "right", marginRight: "-43px" }}>
            <button
              type="submit"
              className="create-plan"
              disabled={!user}
              style={{
                backgroundColor: user ? "#1E3769" : "#D3D3D3",
                borderColor: user ? "#1E3769" : "#D3D3D3",
                color: user ? "#FFFFFF" : "#666666",
                cursor: user ? "pointer" : "not-allowed",
              }}
            >
              {user ? "Create Plan" : "Sign in or sign up to create a plan"}
            </button>
          </div>
        </form>

        {errorMsg && <p className="error">{errorMsg}</p>}
      </div>

      <div
        className="calendar-wrapper"
        style={{ height: "100%", marginRight: "0px", marginLeft: "24px" }}
      >
        {user ? <CalendarFull /> : <LoginComponent setUser={setUser} />}
      </div>
    </div>
  );
}
