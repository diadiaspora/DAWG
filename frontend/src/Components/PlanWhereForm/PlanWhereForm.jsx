import { useState, useRef } from "react";
import * as planService from "../../services/planService";
import { Link } from "react-router-dom";
import Motel from "../../Components/Motel/Motel";
import "./PlanWhereForm.css";

export default function PlanWhereForm({ plan, setPlan }) {
  const [showForm, setShowForm] = useState(
    !(plan?.checkIn || plan?.checkOut || plan?.address),
  );

  const fileInputRef = useRef();

  const [formData, setFormData] = useState({
    checkIn: plan.checkIn || "",
    checkOut: plan.checkOut || "",
    address: plan.address || "",
  });

  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(evt) {
    const { name, value } = evt.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    try {
      const planData = new FormData();

      planData.append("checkIn", formData.checkIn);
      planData.append("checkOut", formData.checkOut);
      planData.append("address", formData.address);

      const receipt = fileInputRef.current?.files?.[0];

      if (receipt) {
        planData.append("receipt", receipt);
      }

      const updatedPlan = await planService.update(plan._id, planData);

      setErrorMsg("");
      setPlan(updatedPlan);

      setFormData({
        checkIn: updatedPlan.checkIn || "",
        checkOut: updatedPlan.checkOut || "",
        address: updatedPlan.address || "",
      });

      setShowForm(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      console.error("Failed to save location details:", err);
      setErrorMsg("Failed to save location details. Please try again.");
    }
  }

  return (
    <div className="plan-where-wrapper">
      <div className="seperator">Where are you staying?</div>

      {showForm ? (
        <div className="planWhereFormContainer plan-where-layout">
          <form
            onSubmit={handleSubmit}
            className="plan-where-form"
            style={{
              padding: "4vmin",
              border: "1px solid #d3d3d3",
              borderRadius: "50px",
              backgroundColor: "#f4f5f5",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              height: "377px",
            }}
          >
            <p className="plan-where-form-heading">Stay Details</p>

            <div className="stay-date-fields">
              <div className="stay-field">
                <label htmlFor="checkIn">Check-In</label>
                <input
                  type="date"
                  id="checkIn"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                />
              </div>

              <div className="stay-field">
                <label htmlFor="checkOut">Check-Out</label>
                <input
                  type="date"
                  id="checkOut"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                />
              </div>

              <div className="stay-field stay-receipt-field">
                <label htmlFor="receipt">Upload Receipt</label>
                <input
                  id="receipt"
                  name="receipt"
                  type="file"
                  accept=".png, .gif, .jpg, .jpeg"
                  ref={fileInputRef}
                />
              </div>
            </div>

            <div className="stay-address-field">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <div className="stay-update-container">
              <button type="submit" className="stay-update-button">
                Update
              </button>
            </div>

            {errorMsg && <p className="error">{errorMsg}</p>}
          </form>

          <div className="plan-where-weather">
            <Motel plan={plan} />
          </div>
        </div>
      ) : (
        <div className="planWhereFormContainer plan-where-layout">
          <div className="planWhereCard stay-display-card">
            <h4 className="stay-display-heading">Stay Details:</h4>

            <div className="stay-display-dates">
              <div className="stay-display-field">
                <strong>Check-In:</strong>
                <div className="stay-display-value">
                  {plan.checkIn
                    ? new Date(plan.checkIn).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "No dates added (Yet)"}
                </div>
              </div>

              <div className="stay-display-field">
                <strong>Check-Out:</strong>
                <div className="stay-display-value">
                  {plan.checkOut
                    ? new Date(plan.checkOut).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "No dates added (Yet)"}
                </div>
              </div>

              <div className="stay-display-field stay-display-receipt">
                <strong>Receipt:</strong>
                {plan.receipt &&
                plan.receipt !== "https://i.imgur.com/KTEjbsw.png" ? (
                  <Link
                    to={`/plans/${plan._id}/receipt`}
                    className="stay-receipt-link"
                  >
                    View Receipt
                  </Link>
                ) : (
                  <div className="stay-no-receipt">No receipt uploaded</div>
                )}
              </div>
            </div>

            <div className="stay-display-address">
              <strong>Address:</strong>
              <div className="stay-address-value">
                {plan.address || "An address hasn't been added"}
              </div>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="stay-edit-button"
            >
              Edit
            </button>
          </div>

          <div className="plan-where-weather">
            <Motel plan={plan} />
          </div>
        </div>
      )}
    </div>
  );
}
