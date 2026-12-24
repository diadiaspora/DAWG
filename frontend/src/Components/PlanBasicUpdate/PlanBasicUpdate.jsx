import { useState } from "react";
import * as planService from "../../services/planService";
import "./PlanBasicUpdate.css";

export default function PlanBasicUpdate({ plan, setPlan }) {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    month: plan?.month || "",
    day: plan?.day || "",
    year: plan?.year || "",
    destination: plan?.destination || "",
    notes: plan?.notes || "",
  });

  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    try {
      const updatedPlan = await planService.update(plan?._id, formData);

      setErrorMsg("");
      setShowForm(false);
      setPlan({ ...updatedPlan });
    } catch (err) {
      setErrorMsg("Failed to save plan details. Please try again.");
      console.error("Error updating plan:", err);
    }
  }

  const handleDeletePlan = async () => {
    try {
      const deletedPlan = await planService.deletePlan(plan._id);

      if (deletedPlan.err) throw new Error(deletedPlan.err);

      setPlan(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="plan-basic-card">
      {showForm ? (
        <form className="plan-basic-form" onSubmit={handleSubmit}>
          <h2>Edit Travel Plan</h2>

          <div className="plan-date-inputs">
            <div>
              <label>Month</label>
              <select
                name="month"
                value={formData.month}
                onChange={handleChange}
                style={{
                  height: "54px",
                  padding: "6px",
                  borderRadius: "50px",
                  width: "200px",
                }}
              >
                <option value="">Month</option>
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

            <div>
              <label>Day</label>
              <select
                name="day"
                value={formData.day}
                onChange={handleChange}
                style={{
                  height: "54px",
                  padding: "6px",
                  borderRadius: "50px",
                  width: "100px",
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

            <div>
              <label>Year</label>
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                style={{
                  height: "54px",
                  padding: "6px",
                  borderRadius: "50px",
                  width: "200px",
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
          </div>

          <label>Destination</label>
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            style={{
              height: "54px",
              padding: "6px",
              borderRadius: "50px",
            }}
          />

          <label>Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            style={{
              height: "200px",
              padding: "6px",
              borderRadius: "25px",
            }}
          />

          {errorMsg && <p className="plan-error">{errorMsg}</p>}

          <div className="plan-form-actions">
            <button
              type="button"
              className="plan-delete-button"
              onClick={handleDeletePlan}
            >
              Delete Plan
            </button>

            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>

            <button type="submit">Update Plan</button>
          </div>
        </form>
      ) : (
        <div className="plan-basic-display">
          <div className="plan-basic-image">
            {plan.destinationImage?.url ? (
              <img
                src={plan.destinationImage.url}
                alt={plan.city || plan.destination || "Trip destination"}
              />
            ) : (
              <div className="plan-basic-placeholder">
                <span>DAWG</span>
                <p>Destination Image</p>
              </div>
            )}
          </div>

          <div className="plan-basic-content">
            <div className="plan-basic-info">
              <div className="plan-destination">
                <h1>{plan.city || plan.destination}</h1>
              </div>

              {plan.country && (
                <p className="plan-basic-country">{plan.country}</p>
              )}

              <div className="plan-trip-date">
                <span>
                  {plan.month} {plan.day}, {plan.year}
                </span>
              </div>

              {plan.notes && (
                <div className="plan-trip-notes">{plan.notes}</div>
              )}
            </div>

            <button
              className="plan-edit-button"
              type="button"
              onClick={() => {
                setFormData({
                  month: plan.month || "",
                  day: plan.day || "",
                  year: plan.year || "",
                  destination: plan.destination || "",
                  notes: plan.notes || "",
                });
                setShowForm(true);
              }}
            >
              Edit Plan
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
