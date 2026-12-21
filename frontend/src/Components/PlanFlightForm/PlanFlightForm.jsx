import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as planService from "../../services/planService";
import "./PlanFlightForm.css";

export default function PlanFlightForm({ plan, setPlan }) {
  const [showForm, setShowForm] = useState(plan ? false : true);

  const fileInputRef = useRef();

  const [formData, setFormData] = useState({
    airline: plan?.airline ? plan.airline : "",
    outboundFlightNumber: plan?.outboundFlightNumber
      ? plan.outboundFlightNumber
      : "",
    outboundDate: plan?.outboundDate ? plan.outboundDate : "",
    outboundDepartureTime: plan?.outboundDepartureTime
      ? plan.outboundDepartureTime
      : "",
    outboundArrivalTime: plan?.outboundArrivalTime
      ? plan.outboundArrivalTime
      : "",

    returnFlightNumber: plan?.returnFlightNumber ? plan.returnFlightNumber : "",
    returnDate: plan?.returnDate ? plan.returnDate : "",
    returnDepartureTime: plan?.returnDepartureTime
      ? plan.returnDepartureTime
      : "",
    returnArrivalTime: plan?.returnArrivalTime ? plan.returnArrivalTime : "",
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

      console.log(fileInputRef.current.files);

      for (const key in formData) {
        planData.append(key, formData[key]);
      }

      if (fileInputRef.current.files.length > 0) {
        planData.append("ticket", fileInputRef.current.files[0]);
      }

      for (const pair of planData.entries()) {
        console.log(`${pair[0]}: ${pair[1]}`);
      }

      const updatedPlan = await planService.update(plan._id, planData);
      setErrorMsg("");
      setPlan({ ...updatedPlan });
      setShowForm(false);
    } catch (err) {
      console.error("Failed to save location details:", err);
      setErrorMsg("Failed to save location details. Please try again.");
    }
  }

  return (
    <div style={{ marginTop: "24px" }}>
      <div className="seperator">Flight Info </div>

      {showForm ? (
        <form
          onSubmit={handleSubmit}
          style={{
            height: "auto",
            marginLeft: "0px",
            marginRight: "0px",
            width: "1080px",
            display: "grid",
            gap: "1.2vmin",
            padding: "4vmin",
            border: "1px solid #d9d9d9",
            borderRadius: "50px",
            marginTop: "0px",
            backgroundColor: "#f4f5f5",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label
              type="button"
              style={{ marginLeft: "0px", marginBottom: "6px" }}
            >
              Upload Ticket
            </label>
            <input
              name="ticket"
              type="file"
              accept=".png, .gif, .jpg, .jpeg"
              ref={fileInputRef}
              style={{
                height: "54px",
                borderRadius: "50px",
                width: "100%",
                border: "1px solid #d3d3d3",
                paddingTop: "12px",
                paddingLeft: "12px",
              }}
            />
          </div>
          <div style={{ display: "flex", marginTop: "12px" }}>
            <div style={{ width: "500px" }}>
              <h4
                style={{
                  fontSize: "18px",
                  fontWeight: "800",
                  color: "#1E3769",
                  marginBottom: "8px",
                }}
              >
                Outbound Flight
              </h4>

              <div
                style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="airline" style={{ marginLeft: "0px" }}>
                    Airline
                  </label>
                  <input
                    type="text"
                    id="airline"
                    name="airline"
                    value={formData.airline}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="outboundFlightNumber"
                    style={{ marginLeft: "0px" }}
                  >
                    Flight Number
                  </label>
                  <input
                    type="text"
                    id="outboundFlightNumber"
                    name="outboundFlightNumber"
                    value={formData.outboundFlightNumber}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="outboundDate" style={{ marginLeft: "0px" }}>
                    Date
                  </label>
                  <input
                    type="date"
                    id="outboundDate"
                    name="outboundDate"
                    value={formData.outboundDate}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
              </div>
              <div
                className="form-group"
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-end",
                  marginTop: "12px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="outboundDepartureTime"
                    style={{ marginLeft: "0px" }}
                  >
                    Departure Time
                  </label>
                  <input
                    type="text"
                    id="outboundDepartureTime"
                    name="outboundDepartureTime"
                    value={formData.outboundDepartureTime}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="outboundArrivalTime"
                    style={{ marginLeft: "0px" }}
                  >
                    Arrival Time
                  </label>
                  <input
                    type="text"
                    id="outboundArrivalTime"
                    name="outboundArrivalTime"
                    value={formData.outboundArrivalTime}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
              </div>
            </div>
            <div style={{ marginLeft: "0px", width: "500px" }}>
              <h4
                style={{
                  fontSize: "18px",
                  fontWeight: "800",
                  color: "#1E3769",
                  marginBottom: "8px",
                }}
              >
                Return Flight
              </h4>
              <div
                className="form-group"
                style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="airline" style={{ marginLeft: "0px" }}>
                    Airline
                  </label>
                  <input
                    type="text"
                    id="airline"
                    name="airline"
                    value={formData.airline}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="returnFlightNumber"
                    style={{ marginLeft: "0px" }}
                  >
                    Flight Number
                  </label>
                  <input
                    type="text"
                    id="returnFlightNumber"
                    name="returnFlightNumber"
                    value={formData.returnFlightNumber}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label htmlFor="returnDate" style={{ marginLeft: "0px" }}>
                    Date
                  </label>
                  <input
                    type="date"
                    id="returnDate"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
              </div>
              <div
                className="form-group"
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-end",
                  marginTop: "12px",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="returnDepartureTime"
                    style={{ marginLeft: "0px" }}
                  >
                    Departure Time
                  </label>
                  <input
                    type="text"
                    id="returnDepartureTime"
                    name="returnDepartureTime"
                    value={formData.returnDepartureTime}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <label
                    htmlFor="returnArrivalTime"
                    style={{ marginLeft: "0px" }}
                  >
                    Arrival Time
                  </label>
                  <input
                    type="text"
                    id="returnArrivalTime"
                    name="returnArrivalTime"
                    value={formData.returnArrivalTime}
                    onChange={handleChange}
                    style={{
                      height: "44px",
                      borderRadius: "50px",
                      width: "150px",
                      border: "1px solid #d3d3d3",
                      marginTop: "6px",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              borderRadius: "50px",
              border: "none",
              backgroundColor: "#1E3769",
              color: "white",
              cursor: "pointer",
              height: "44px",
              fontSize: "18px",
              marginRight: "30px",
            }}
          >
            Update
          </button>
          {errorMsg && <p className="error">{errorMsg}</p>}
        </form>
      ) : (
        <div
          className="planFlightCard"
          style={{
            marginLeft: "0px",
            marginRight: "0px",
            backgroundColor: "#ffffff",
            width: "1080px",
            borderRadius: "50px",
            padding: "4vmin",
            display: "flex",
            flexDirection: "column",
            gap: "1.5vmin",
            marginTop: "24px",
            borderStyle: "solid",
            borderWidth: "1px",
            borderColor: "#d9d9d9",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          }}
        >
          <div style={{ display: "flex" }}>
            <div style={{ width: "500px" }}>
              <h4
                style={{
                  fontSize: "18px",
                  fontWeight: "800",
                  color: "#1E3769",
                }}
              >
                Outbound:
              </h4>
              <div>
                <div style={{ display: "flex", marginTop: "8px" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div>
                      <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                        {" "}
                        Airline:
                      </strong>
                    </div>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginRight: "12px",
                        marginTop: "6px",
                      }}
                    >
                      {plan.airline || "N/A"}
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                        Flight Number:
                      </strong>
                    </div>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        marginTop: "6px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginRight: "12px",
                      }}
                    >
                      {plan.outboundFlightNumber || "N/A"}
                    </div>
                  </div>
                  <div>
                    <div>
                      <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                        Date:
                      </strong>
                    </div>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        marginTop: "6px",
                        paddingTop: "8px",
                      }}
                    >
                      {plan.outboundDate
                        ? new Date(plan.outboundDate).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            },
                          )
                        : "N/A"}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", marginTop: "12px" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div>
                      <strong
                        style={{
                          fontSize: "16px",
                          fontWeight: "600",
                          color: "#000000",
                        }}
                      >
                        Departure Time:
                      </strong>
                    </div>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginTop: "6px",
                        marginRight: "12px",
                      }}
                    >
                      {plan.outboundDepartureTime || "N/A"}
                    </div>
                  </div>
                  <div>
                    <strong
                      style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#000000",
                      }}
                    >
                      Arrival Time:
                    </strong>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginTop: "6px",
                        marginRight: "12px",
                      }}
                    >
                      {plan.outboundArrivalTime || "N/A"}
                    </div>
                  </div>
                  <div style={{ display: "flex" }}>
                    <Link
                      to={`/plans/${plan._id}/ticket`}
                      style={{
                        backgroundColor: "#d9d9d9",
                        width: "150px",
                        marginTop: "22px",
                        color: "black",
                        height: "44px",
                        borderRadius: "50px",
                        borderWidth: "2px",
                        borderColor: "#d9d9d9",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textDecoration: "none",
                      }}
                    >
                      View Ticket
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <>
              <div
                style={{
                  marginLeft: "42px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "800",
                      color: "#1E3769",
                    }}
                  >
                    Inbound:
                  </h4>
                </div>
                <div style={{ display: "flex", marginTop: "8px" }}>
                  <div>
                    <div style={{ display: "flex" }}>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <div>
                          <strong
                            style={{ fontSize: "16px", fontWeight: "600" }}
                          >
                            Airline:
                          </strong>
                        </div>
                        <div
                          style={{
                            width: "150px",
                            borderRadius: "50px",
                            height: "44px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #57B6CC",
                            marginLeft: "0px",
                            paddingLeft: "8px",
                            paddingTop: "8px",
                            marginRight: "12px",
                            marginTop: "6px",
                          }}
                        >
                          <div>{plan.airline || "N/A"}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                          Flight Number:
                        </strong>

                        <div
                          style={{
                            width: "150px",
                            borderRadius: "50px",
                            height: "44px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #57B6CC",
                            marginLeft: "0px",
                            paddingLeft: "8px",
                            paddingTop: "8px",
                            marginRight: "12px",
                            marginTop: "6px",
                          }}
                        >
                          {plan.returnFlightNumber || "N/A"}
                        </div>
                      </div>
                      <div>
                        <div>
                          <strong
                            style={{ fontSize: "16px", fontWeight: "600" }}
                          >
                            Date:
                          </strong>
                        </div>
                        <div
                          style={{
                            width: "150px",
                            borderRadius: "50px",
                            height: "44px",
                            backgroundColor: "#ffffff",
                            border: "1px solid #57B6CC",
                            marginLeft: "0px",
                            paddingLeft: "8px",
                            paddingTop: "8px",
                            marginRight: "12px",
                            marginTop: "6px",
                          }}
                        >
                          {plan.returnDate
                            ? new Date(plan.returnDate).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                },
                              )
                            : "N/A"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", marginTop: "12px" }}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div>
                      <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                        DepartTime:
                      </strong>
                    </div>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginRight: "12px",
                        marginTop: "6px",
                      }}
                    >
                      {plan.returnDepartureTime || "N/A"}
                    </div>
                  </div>
                  <div>
                    <strong style={{ fontSize: "16px", fontWeight: "600" }}>
                      Arrival Time:
                    </strong>
                    <div
                      style={{
                        width: "150px",
                        borderRadius: "50px",
                        height: "44px",
                        backgroundColor: "#ffffff",
                        border: "1px solid #57B6CC",
                        marginLeft: "0px",
                        paddingLeft: "8px",
                        paddingTop: "8px",
                        marginRight: "12px",
                        marginTop: "6px",
                      }}
                    >
                      {plan.returnArrivalTime || "N/A"}
                    </div>
                  </div>
                  <div style={{ display: "flex" }}>
                    <Link
                      to={`/plans/${plan._id}/ticket`}
                      style={{
                        backgroundColor: "#d9d9d9",
                        width: "150px",
                        marginTop: "18px",
                        color: "black",
                        height: "44px",
                        borderRadius: "50px",
                        borderWidth: "2px",
                        borderColor: "#d9d9d9",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        textDecoration: "none",
                      }}
                    >
                      View Ticket
                    </Link>
                  </div>
                </div>
              </div>
            </>
          </div>
          {!plan.airline &&
            !plan.outboundFlightNumber &&
            !plan.outboundDate &&
            !plan.returnFlightNumber && <p>No flight details entered yet.</p>}
          <button
            onClick={() => setShowForm(true)}
            style={{
              height: "44px",
              backgroundColor: "#1E3769",
              borderWidth: "2px",
              borderColor: "#1E3769",
              borderRadius: "50px",
              fontSize: "18px",
            }}
          >
            Edit
          </button>
        </div>
      )}
    </div>
  );
}
