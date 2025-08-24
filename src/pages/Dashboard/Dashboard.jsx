import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Dashboard.module.css"

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [destination, setDestination] = useState("");
  const [results, setResults] = useState([]);
  const [plan, setPlan] = useState("");
  const [price, setPrice] = useState("");
  const [flights, setFlights] = useState([]);

  const prices = {
    Economy: "$200",
    Business: "$500",
    "First Class": "$1000",
  };

  // Load user and flights
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("signupData"));
    if (!savedUser) {
      navigate("/signup");
    } else {
      setUser(savedUser);
    }

    const savedFlights = JSON.parse(localStorage.getItem("bookedFlights")) || [];
    setFlights(savedFlights);
  }, [navigate]);

  // Handle country search
  const handleSearch = async (query) => {
    setDestination(query);
    if (query.trim().length < 1) {
      setResults([]);
      return;
    }
    try {
      const res = await fetch(`https://restcountries.com/v3.1/name/${query}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setResults(data.map((c) => c.name.common));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle ticket plan selection
  const handlePlanChange = (e) => {
    const selectedPlan = e.target.value;
    setPlan(selectedPlan);
    setPrice(prices[selectedPlan] || "");
  };

  // Handle booking
  const handleBook = (e) => {
    e.preventDefault();
    if (!destination || !plan || !price) {
      alert("Please fill all fields.");
      return;
    }
    const newFlight = { destination, plan, price };
    const updatedFlights = [...flights, newFlight];
    setFlights(updatedFlights);
    localStorage.setItem("bookedFlights", JSON.stringify(updatedFlights));
    setDestination("");
    setPlan("");
    setPrice("");
    setResults([]);
  };

  // Remove flight
  const removeFlight = (idx) => {
    const updatedFlights = flights.filter((_, i) => i !== idx);
    setFlights(updatedFlights);
    localStorage.setItem("bookedFlights", JSON.stringify(updatedFlights));
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("signupData");
    localStorage.removeItem("bookedFlights");
    navigate("/");
  };

  return (
    <div className= {styles.dashboard_container}>
      <h2>Hello, {user?.fullname}!</h2>

      <form onSubmit={handleBook} id="flightForm">
        <div className= {styles.form_group} style={{ position: "relative" }}>
          <label htmlFor="countrySearch">Destination Country</label>
          <input
            type="text"
            id="countrySearch"
            placeholder="Type a country..."
            value={destination}
            onChange={(e) => handleSearch(e.target.value)}
            autoComplete="off"
          />
          {results.length > 0 && (
            <div id="countryResults" className= {styles.dropdown_list}>
              {results.map((country, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setDestination(country);
                    setResults([]);
                  }}
                >
                  {country}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className= {styles.form_group}>
          <label htmlFor="ticketPlan">Ticket Plan</label>
          <select id="ticketPlan" value={plan} onChange={handlePlanChange} required>
            <option value="">Select a plan</option>
            <option value="Economy">Economy</option>
            <option value="Business">Business</option>
            <option value="First Class">First Class</option>
          </select>
        </div>

        <div className= {styles.form_group}>
          <label htmlFor="price">Price</label>
          <input type="text" id="price" value={price} readOnly />
        </div>

        <button type="submit" className= {styles.btn}>
          Book Flight
        </button>
      </form>

      <div className= {styles.booked_flights}>
        <h3>Your Booked Flights</h3>
        <ul id="flightsList">
          {flights.length > 0 ? (
            flights.map((flight, idx) => (
              <li key={idx}>
                <span>
                  <strong>{flight.destination}</strong> - {flight.plan} ({flight.price})
                </span>
                <button
                  onClick={() => removeFlight(idx)}
                  style={{
                    background: "#d84315",
                    color: "#fff",
                    border: "none",
                    padding: "0.3rem 0.7rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </li>
            ))
          ) : (
            <p>No flights booked yet.</p>
          )}
        </ul>
      </div>

      <button className= {styles.logout_btn} onClick={logout}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
