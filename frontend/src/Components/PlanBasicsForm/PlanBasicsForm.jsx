import { useState, useEffect } from "react";
import * as planService from "../../services/planService";
import "./PlanBasicForm.css";
import { useNavigate, Link } from "react-router-dom";
import CalendarFull from "../CalendarFull/CalendarFull.jsx";
import Select from "react-select";
import LoginComponent from "../LoginComponent/LoginComponent.jsx";


const countries = [
  ["AF", "Afghanistan"],
  ["AL", "Albania"],
  ["DZ", "Algeria"],
  ["AD", "Andorra"],
  ["AO", "Angola"],
  ["AG", "Antigua and Barbuda"],
  ["AR", "Argentina"],
  ["AM", "Armenia"],
  ["AU", "Australia"],
  ["AT", "Austria"],
  ["AZ", "Azerbaijan"],
  ["BS", "Bahamas"],
  ["BH", "Bahrain"],
  ["BD", "Bangladesh"],
  ["BB", "Barbados"],
  ["BY", "Belarus"],
  ["BE", "Belgium"],
  ["BZ", "Belize"],
  ["BJ", "Benin"],
  ["BT", "Bhutan"],
  ["BO", "Bolivia"],
  ["BA", "Bosnia and Herzegovina"],
  ["BW", "Botswana"],
  ["BR", "Brazil"],
  ["BN", "Brunei"],
  ["BG", "Bulgaria"],
  ["BF", "Burkina Faso"],
  ["BI", "Burundi"],
  ["CV", "Cape Verde"],
  ["KH", "Cambodia"],
  ["CM", "Cameroon"],
  ["CA", "Canada"],
  ["CF", "Central African Republic"],
  ["TD", "Chad"],
  ["CL", "Chile"],
  ["CN", "China"],
  ["CO", "Colombia"],
  ["KM", "Comoros"],
  ["CG", "Congo"],
  ["CD", "Democratic Republic of the Congo"],
  ["CR", "Costa Rica"],
  ["HR", "Croatia"],
  ["CY", "Cyprus"],
  ["CZ", "Czech Republic"],
  ["DK", "Denmark"],
  ["DJ", "Djibouti"],
  ["DM", "Dominica"],
  ["DO", "Dominican Republic"],
  ["EC", "Ecuador"],
  ["EG", "Egypt"],
  ["SV", "El Salvador"],
  ["GQ", "Equatorial Guinea"],
  ["ER", "Eritrea"],
  ["EE", "Estonia"],
  ["SZ", "Eswatini"],
  ["ET", "Ethiopia"],
  ["FJ", "Fiji"],
  ["FI", "Finland"],
  ["FR", "France"],
  ["GA", "Gabon"],
  ["GM", "Gambia"],
  ["GE", "Georgia"],
  ["DE", "Germany"],
  ["GH", "Ghana"],
  ["GR", "Greece"],
  ["GD", "Grenada"],
  ["GT", "Guatemala"],
  ["GN", "Guinea"],
  ["GW", "Guinea-Bissau"],
  ["GY", "Guyana"],
  ["HT", "Haiti"],
  ["HN", "Honduras"],
  ["HU", "Hungary"],
  ["IS", "Iceland"],
  ["IN", "India"],
  ["ID", "Indonesia"],
  ["IR", "Iran"],
  ["IQ", "Iraq"],
  ["IE", "Ireland"],
  ["IL", "Israel"],
  ["IT", "Italy"],
  ["JM", "Jamaica"],
  ["JP", "Japan"],
  ["JO", "Jordan"],
  ["KZ", "Kazakhstan"],
  ["KE", "Kenya"],
  ["KI", "Kiribati"],
  ["KW", "Kuwait"],
  ["KG", "Kyrgyzstan"],
  ["LA", "Laos"],
  ["LV", "Latvia"],
  ["LB", "Lebanon"],
  ["LS", "Lesotho"],
  ["LR", "Liberia"],
  ["LY", "Libya"],
  ["LI", "Liechtenstein"],
  ["LT", "Lithuania"],
  ["LU", "Luxembourg"],
  ["MG", "Madagascar"],
  ["MW", "Malawi"],
  ["MY", "Malaysia"],
  ["MV", "Maldives"],
  ["ML", "Mali"],
  ["MT", "Malta"],
  ["MH", "Marshall Islands"],
  ["MR", "Mauritania"],
  ["MU", "Mauritius"],
  ["MX", "Mexico"],
  ["FM", "Micronesia"],
  ["MD", "Moldova"],
  ["MC", "Monaco"],
  ["MN", "Mongolia"],
  ["ME", "Montenegro"],
  ["MA", "Morocco"],
  ["MZ", "Mozambique"],
  ["MM", "Myanmar"],
  ["NA", "Namibia"],
  ["NR", "Nauru"],
  ["NP", "Nepal"],
  ["NL", "Netherlands"],
  ["NZ", "New Zealand"],
  ["NI", "Nicaragua"],
  ["NE", "Niger"],
  ["NG", "Nigeria"],
  ["KR", "South Korea"],
  ["MK", "North Macedonia"],
  ["NO", "Norway"],
  ["OM", "Oman"],
  ["PK", "Pakistan"],
  ["PW", "Palau"],
  ["PA", "Panama"],
  ["PG", "Papua New Guinea"],
  ["PY", "Paraguay"],
  ["PE", "Peru"],
  ["PH", "Philippines"],
  ["PL", "Poland"],
  ["PT", "Portugal"],
  ["QA", "Qatar"],
  ["RO", "Romania"],
  ["RU", "Russia"],
  ["RW", "Rwanda"],
  ["KN", "Saint Kitts and Nevis"],
  ["LC", "Saint Lucia"],
  ["VC", "Saint Vincent and the Grenadines"],
  ["WS", "Samoa"],
  ["SM", "San Marino"],
  ["ST", "Sao Tome and Principe"],
  ["SA", "Saudi Arabia"],
  ["SN", "Senegal"],
  ["RS", "Serbia"],
  ["SC", "Seychelles"],
  ["SL", "Sierra Leone"],
  ["SG", "Singapore"],
  ["SK", "Slovakia"],
  ["SI", "Slovenia"],
  ["SB", "Solomon Islands"],
  ["SO", "Somalia"],
  ["ZA", "South Africa"],
  ["ES", "Spain"],
  ["LK", "Sri Lanka"],
  ["SD", "Sudan"],
  ["SR", "Suriname"],
  ["SE", "Sweden"],
  ["CH", "Switzerland"],
  ["SY", "Syria"],
  ["TW", "Taiwan"],
  ["TJ", "Tajikistan"],
  ["TZ", "Tanzania"],
  ["TH", "Thailand"],
  ["TG", "Togo"],
  ["TO", "Tonga"],
  ["TT", "Trinidad and Tobago"],
  ["TN", "Tunisia"],
  ["TR", "Turkey"],
  ["TM", "Turkmenistan"],
  ["TV", "Tuvalu"],
  ["UG", "Uganda"],
  ["UA", "Ukraine"],
  ["AE", "United Arab Emirates"],
  ["GB", "United Kingdom"],
  ["US", "United States"],
  ["UY", "Uruguay"],
  ["UZ", "Uzbekistan"],
  ["VU", "Vanuatu"],
  ["VA", "Vatican City"],
  ["VE", "Venezuela"],
  ["VN", "Vietnam"],
  ["YE", "Yemen"],
  ["ZM", "Zambia"],
  ["ZW", "Zimbabwe"],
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

  const [destinationPhotos, setDestinationPhotos] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [destinationWeather, setDestinationWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 768);
    }

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Search Unsplash after the user finishes typing.
  useEffect(() => {
    const city = formData.city.trim();
    const countryName = countries.find(
      ([code]) => code === formData.country,
    )?.[1];

    setSelectedImage(null);
    setDestinationPhotos([]);
    setPhotoError("");

    if (city.length < 2 || !countryName) {
      setPhotosLoading(false);
      return;
    }

    let active = true;

    setPhotosLoading(true);

    const timeout = setTimeout(async () => {
      try {
        const photos = await planService.searchDestinationImages(
          city,
          countryName,
        );

        if (active) {
          setDestinationPhotos(photos);
        }
      } catch (err) {
        if (active) {
          setPhotoError("Unable to load destination photos. Please try again.");
          setDestinationPhotos([]);
        }
      } finally {
        if (active) {
          setPhotosLoading(false);
        }
      }
    }, 600);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [formData.city, formData.country]);

  // Search destination weather using the same city and country.
  useEffect(() => {
    const city = formData.city.trim();
    const countryName = countries.find(
      ([code]) => code === formData.country,
    )?.[1];

    setDestinationWeather(null);
    setWeatherError("");

    if (city.length < 2 || !countryName) {
      setWeatherLoading(false);
      return;
    }

    let active = true;

    setWeatherLoading(true);

    const timeout = setTimeout(async () => {
      try {
        const weather = await planService.getDestinationWeather(
          city,
          countryName,
        );

        if (active) {
          setDestinationWeather(weather);
        }
      } catch (err) {
        if (active) {
          setWeatherError("Unable to load destination weather.");
          setDestinationWeather(null);
        }
      } finally {
        if (active) {
          setWeatherLoading(false);
        }
      }
    }, 600);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [formData.city, formData.country]);

  function handleChange(evt) {
    const { name, value } = evt.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleDateChange(evt) {
    const date = evt.target.value;

    if (!date) {
      setFormData((prev) => ({
        ...prev,
        month: "",
        day: "",
        year: "",
      }));
      return;
    }

    const [year, month, day] = date.split("-");

    setFormData((prev) => ({
      ...prev,
      year,
      month: new Date(year, month - 1).toLocaleString("default", {
        month: "long",
      }),
      day,
    }));
  }

  async function handleSelectImage(photo) {
    // Show the selected image immediately, even for guests.
    setSelectedImage(photo);

    try {
      await planService.trackDestinationImageDownload(photo.downloadLocation);
    } catch (err) {
      console.error("Unsplash download tracking failed:", err);
    }
  }

  async function handleSubmit(evt) {
    evt.preventDefault();

    // Visitors can select photos, but only logged-in users can save plans.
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
        destinationImage: selectedImage,
      };

      const plan = await planService.create(planData);

      navigate(`/plans/${plan._id}`);
    } catch (err) {
      console.error("Saving plan failed:", err);
      setErrorMsg("Saving Plan Failed");
    }
  }

  return (
    <div className="plan-container">
      <div className="planBasic">
        <div className="plan-heading">
          <div className="seperator">Create a Plan</div>
        </div>

        <form
          className="formula"
          onSubmit={handleSubmit}
          style={{ height: "auto" }}
        >
          {/* ROW 1: DATE */}
          <div className="plan-date-row">
            {isMobile ? (
              <div className="plan-date-field">
                <label>Date</label>
                <input
                  type="date"
                  onChange={handleDateChange}
                  className="plan-date-input"
                />
              </div>
            ) : (
              <>
                <div className="plan-date-field">
                  <label>Month</label>
                  <select
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    required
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

                <div className="plan-date-field">
                  <label>Day</label>
                  <select
                    name="day"
                    value={formData.day}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Day</option>
                    {[...Array(31).keys()].map((d) => (
                      <option key={d + 1} value={d + 1}>
                        {d + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="plan-date-field">
                  <label>Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Year</option>
                    {[2026, 2027, 2028, 2029, 2030].map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>

          {/* ROW 2: DESTINATION */}
          <div className="plan-destination-row">
            <div className="plan-destination-field">
              <label>City</label>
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

            <div className="plan-destination-field">
              <label>Country</label>

              <Select
                classNamePrefix="country-select"
                name="country"
                options={countries.map(([code, name]) => ({
                  value: code,
                  label: `${getFlag(code)} ${name}`,
                }))}
                value={
                  countries
                    .map(([code, name]) => ({
                      value: code,
                      label: `${getFlag(code)} ${name}`,
                    }))
                    .find((option) => option.value === formData.country) || null
                }
                onChange={(selectedOption) =>
                  setFormData((prev) => ({
                    ...prev,
                    country: selectedOption ? selectedOption.value : "",
                  }))
                }
                placeholder="Search country..."
                isSearchable
                isClearable
              />
            </div>
          </div>

          {/* ROW 3: UNSPLASH PHOTO RESULTS */}
          <div className="destination-photo-section">
            <div className="destination-photo-heading">
              Choose a destination cover photo
            </div>

            <p className="destination-photo-description">
              Select a photo that represents your destination. This photo will
              appear on your saved travel plan.
            </p>

            {photosLoading && (
              <p className="destination-photo-status">
                Searching destination photos...
              </p>
            )}

            {photoError && (
              <p className="destination-photo-error">{photoError}</p>
            )}

            {!photosLoading &&
              !photoError &&
              formData.city.trim().length >= 2 &&
              formData.country &&
              destinationPhotos.length === 0 && (
                <p className="destination-photo-status">
                  No photos found. Try another city name.
                </p>
              )}

            {destinationPhotos.length > 0 && (
              <div className="destination-photo-grid">
                {destinationPhotos.map((photo) => (
                  <button
                    type="button"
                    key={photo.id}
                    className={`destination-photo-option ${
                      selectedImage?.id === photo.id ? "selected" : ""
                    }`}
                    onClick={() => handleSelectImage(photo)}
                    aria-label={`Select photo by ${photo.photographerName}`}
                    aria-pressed={selectedImage?.id === photo.id}
                  >
                    <img
                      src={photo.thumbnailUrl}
                      alt={`Destination photo by ${photo.photographerName}`}
                    />

                    {selectedImage?.id === photo.id && (
                      <span className="destination-photo-check">Selected</span>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* LARGE SELECTED IMAGE PREVIEW - AVAILABLE TO EVERYONE */}
            {selectedImage && (
              <div className="destination-selected-preview">
                <div className="destination-selected-preview-heading">
                  Your selected cover photo
                </div>

                <img
                  className="destination-selected-preview-image"
                  src={selectedImage.url}
                  alt={`Selected destination cover by ${selectedImage.photographerName}`}
                />

                <div className="destination-photo-attribution">
                  <span>Photo by </span>
                  <a
                    href={selectedImage.photographerUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {selectedImage.photographerName}
                  </a>
                  <span> on </span>
                  <a
                    href={selectedImage.unsplashUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Unsplash
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* NOTES */}
          {!isMobile && (
            <div className="plan-notes">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
              />
            </div>
          )}

          {/* CREATE PLAN */}
          <div className="plan-submit-row">
            <button
              type="submit"
              className="create-plan"
              disabled={!user}
              style={{
                backgroundColor: user ? "#1E3769" : "#D3D3D3",
                borderColor: user ? "#1E3769" : "#D3D3D3",
                color: user ? "#FFFFFF" : "#666666",
                cursor: user ? "pointer" : "not-allowed",
                height: "54px",
                width: "100%",
                borderRadius: "50px",
              }}
            >
              {user ? (
                "Create Plan"
              ) : (
                <>
                  <Link to="/login" className="plan-auth-link">
                    Sign in
                  </Link>{" "}
                  or{" "}
                  <Link to="/signup" className="plan-auth-link">
                    Sign up
                  </Link>{" "}
                  to create a plan
                </>
              )}
            </button>
          </div>
        </form>

        {errorMsg && <p className="error">{errorMsg}</p>}
      </div>

      <div
        className="calendar-wrapper"
        style={{
          height: "100%",
          marginRight: "0px",
          marginLeft: "24px",
        }}
      >
        {user ? <CalendarFull /> : <LoginComponent setUser={setUser} />}

        <div className="destination-weather-card">
          <h3
            style={{ fontWeight: "800", fontSize: "18px", textAlign: "center" }}
          >
            Destination Weather
          </h3>

          {weatherLoading && <p>Loading weather...</p>}

          {weatherError && <p className="weather-error">{weatherError}</p>}

          {destinationWeather && (
            <>
              <div className="weather-current">
                <div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "700",
                      marginTop: "8px",
                    }}
                  >
                    {destinationWeather.location.city},{" "}
                    {destinationWeather.location.country}
                  </h4>
                  <p>{destinationWeather.current.condition}</p>
                </div>

                <div className="weather-temperature">
                  <img
                    src={`https:${destinationWeather.current.icon}`}
                    alt={destinationWeather.current.condition}
                  />
                  <span>
                    {Math.round(destinationWeather.current.temperature)}°
                  </span>
                </div>
              </div>

              <div className="weather-details">
                <p style={{ color: "#000000" }}>
                  Feels like:{" "}
                  <strong>
                    {Math.round(destinationWeather.current.feelsLike)}°
                  </strong>
                </p>
                <p>
                  Humidity:{" "}
                  <strong>{destinationWeather.current.humidity}%</strong>
                </p>
                <p>
                  Wind: <strong>{destinationWeather.current.wind}</strong>
                </p>
              </div>

              <div className="weather-forecast">
                <h4>3-Day Forecast</h4>

                {destinationWeather.forecast.map((day) => (
                  <div className="weather-forecast-day" key={day.date}>
                    <span>
                      {new Date(`${day.date}T12:00:00`).toLocaleDateString(
                        "en-US",
                        { weekday: "short" },
                      )}
                    </span>

                    <img src={`https:${day.icon}`} alt={day.condition} />

                    <span>
                      {Math.round(day.maxTemperature)}° /{" "}
                      {Math.round(day.minTemperature)}°
                    </span>
                  </div>
                ))}
              </div>

              <div className="weather-attribution">
                Weather data by{" "}
                <a
                  href="https://www.weatherapi.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  WeatherAPI.com
                </a>
              </div>
            </>
          )}

          {!weatherLoading &&
            !weatherError &&
            !destinationWeather &&
            formData.city.trim().length < 2 && (
              <p
                style={{
                  fontWeight: "500",
                  fontSize: "14px",
                  textAlign: "center",
                  marginTop: "6px",
                }}
              >
                Enter a destination to see its weather.
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
