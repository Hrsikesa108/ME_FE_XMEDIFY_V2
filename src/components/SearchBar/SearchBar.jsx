import { useState, useEffect } from "react";
import axios from "axios";
import { Select, MenuItem, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import HeroServices from "../IconLayout/HeroServices";

const BASE = "https://meddata-backend.onrender.com";

function SearchBar() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${BASE}/states`)
      .then((res) => {
        setStates(res.data);
      })
      .catch(() => {
        setStates(["Alabama"]);
      });
  }, []);

  const handleState = async (e) => {
    const s = e.target.value;
    setState(s);
    setCity("");

    try {
      const res = await axios.get(`${BASE}/cities/${s}`);
      setCities(res.data);
    } catch (error) {
      setCities(s === "Alabama" ? ["DOTHAN"] : []);
    }
  };

  const submit = (e) => {
    e.preventDefault();

    if (!state || !city) {
      return;
    }

    navigate(`/search?state=${state}&city=${city}`);
  };

  return (
    <section className="search-panel" id="search-panel">
      <div className="container">
        <form onSubmit={submit} className="search-card">
          <div className="search-card__intro">
            <p className="section-heading__eyebrow">FIND THE RIGHT CARE</p>
            <h2 className="section-title">
              Search hospitals, compare cities, and book a free center visit.
            </h2>
            <p className="section-copy">
              A cleaner flow for discovering specialist care near you, without
              the clutter of a typical listings page.
            </p>
          </div>

          <div className="search-fields">
            <div className="search-field-group">
              <span className="search-field__label">State</span>
              <div id="state" className="search-field">
                <Select
                  fullWidth
                  value={state}
                  onChange={handleState}
                  displayEmpty
                  inputProps={{ "aria-label": "Select State" }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: 3,
                        mt: 1,
                        boxShadow: "0 20px 45px rgba(16, 40, 81, 0.16)"
                      }
                    }
                  }}
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none"
                    },
                    "& .MuiSelect-select": {
                      py: "15px",
                      px: 0,
                      color: state ? "#102851" : "#7a8ba5",
                      fontWeight: 700
                    }
                  }}
                >
                  <MenuItem value="">Select State</MenuItem>

                  {states.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
              </div>
            </div>

            <div className="search-field-group">
              <span className="search-field__label">City</span>
              <div id="city" className="search-field">
                <Select
                  fullWidth
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  displayEmpty
                  inputProps={{ "aria-label": "Select City" }}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        borderRadius: 3,
                        mt: 1,
                        boxShadow: "0 20px 45px rgba(16, 40, 81, 0.16)"
                      }
                    }
                  }}
                  sx={{
                    width: "100%",
                    "& .MuiOutlinedInput-notchedOutline": {
                      border: "none"
                    },
                    "& .MuiSelect-select": {
                      py: "15px",
                      px: 0,
                      color: city ? "#102851" : "#7a8ba5",
                      fontWeight: 700
                    }
                  }}
                >
                  <MenuItem value="">Select City</MenuItem>

                  {cities.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
              </div>
            </div>

            <Button
              id="searchBtn"
              type="submit"
              variant="contained"
              className="search-button"
            >
              Search
            </Button>
          </div>

          <div className="search-services__header">
            <span>You may be looking for</span>
          </div>
          <HeroServices />
        </form>
      </div>
    </section>
  );
}

export default SearchBar;
