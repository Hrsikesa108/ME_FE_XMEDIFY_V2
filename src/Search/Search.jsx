import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Select, MenuItem } from "@mui/material";
import HospitalCard from "../components/HospitalCard/HospitalCard";
import cta from "../assets/cta.jpg";

const BASE = "https://meddata-backend.onrender.com";

function Search() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const stateParam = params.get("state");
  const cityParam = params.get("city");

  const [hospitals, setHospitals] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedState, setSelectedState] = useState(stateParam || "");
  const [selectedCity, setSelectedCity] = useState(cityParam || "");

  useEffect(() => {
    axios
      .get(`${BASE}/states`)
      .then((res) => setStates(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (selectedState) {
      axios
        .get(`${BASE}/cities/${selectedState}`)
        .then((res) => setCities(res.data))
        .catch(() => {});
    }
  }, [selectedState]);

  useEffect(() => {
    if (!stateParam || !cityParam) {
      setHospitals([]);
      return;
    }
    axios
      .get(`${BASE}/data?state=${stateParam}&city=${cityParam}`)
      .then((res) => setHospitals(res.data))
      .catch(() => setHospitals([]));
  }, [stateParam, cityParam]);

  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
    setSelectedCity("");
    setCities([]);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!selectedState || !selectedCity) return;
    navigate(`/search?state=${selectedState}&city=${selectedCity}`);
  };

  const cityLabel = cityParam ? cityParam.toLowerCase() : "your city";

  return (
    <div className="search-page">
      <section className="search-page__hero">
        <div className="container">
          <form onSubmit={submit} className="search-compact-form">
            <div className="search-compact__field">
              <span className="search-compact__icon">📍</span>
              <Select
                value={selectedState}
                onChange={handleStateChange}
                displayEmpty
                variant="standard"
                disableUnderline
                sx={{
                  flex: 1,
                  "& .MuiSelect-select": {
                    py: 0,
                    color: selectedState ? "#102851" : "#999",
                    fontWeight: 600,
                    background: "transparent"
                  }
                }}
              >
                <MenuItem value="">State</MenuItem>
                {states.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
            </div>

            <div className="search-compact__divider" />

            <div className="search-compact__field">
              <span className="search-compact__icon">📍</span>
              <Select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                displayEmpty
                variant="standard"
                disableUnderline
                sx={{
                  flex: 1,
                  "& .MuiSelect-select": {
                    py: 0,
                    color: selectedCity ? "#102851" : "#999",
                    fontWeight: 600,
                    background: "transparent"
                  }
                }}
              >
                <MenuItem value="">City</MenuItem>
                {cities.map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </Select>
            </div>

            <button type="submit" className="search-compact__btn">
              🔍 Search
            </button>
          </form>
        </div>
      </section>

      <div className="container">
        <div className="search-results-info">
          <div className="search-results-info__heading">
            <span className="search-results-info__icon">✅</span>
            <div>
              <h1>{hospitals.length} medical centers available in {cityLabel}</h1>
              <p>Book appointments with minimum wait-time &amp; verified doctor details</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container search-layout">
        <div className="results">
          {hospitals.length === 0 ? (
            <div className="empty-state">
              No medical centers found. Try a different state or city.
            </div>
          ) : (
            hospitals.map((hospital) => (
              <HospitalCard
                key={hospital["Provider ID"] || hospital["Hospital Name"]}
                hospital={hospital}
              />
            ))
          )}
        </div>

        <aside className="ad-banner">
          <div className="ad-banner__card">
            <img src={cta} alt="Free appointment offer" />
            <div className="ad-banner__content">
              <p className="ad-banner__tag">This World Oral Health Day,</p>
              <strong>
                Get a <span className="ad-banner__free">FREE</span> Appointment*
              </strong>
              <span>with Top Dentists.</span>
              <span className="ad-banner__badge">LIMITED PERIOD OFFER</span>
              <small>#BeSensitiveToOralHealth</small>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Search;
