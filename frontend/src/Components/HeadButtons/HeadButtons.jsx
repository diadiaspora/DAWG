import "./HeadButtons.css";

const HeadButtons = ({ activeForm, setActiveForm }) => {
  const buttons = [
    { key: "flights", label: "Flights" },
    { key: "airlineInfo", label: "Airline Info" },
    { key: "documents", label: "Documents" },
    { key: "services", label: "Services" },
  ];

  return (
    <div className="allHeader">
      <div className="headbuttons">
        {buttons.map(({ key, label }) => (
          <button
            key={key}
            className={`${activeForm === key ? "selected" : ""} ${
              key === "flights" ? "flights-only" : ""
            }`}
            onClick={() => {
              if (key === "flights") {
                window.location.href = "/";
              } else {
                setActiveForm(key);
              }
            }}
          >
            {label}
          </button>
        ))}

        <div className="headbuttons-scoop"></div>
      </div>
    </div>
  );
};

export default HeadButtons;
