import React, { useState } from "react";

export default function GymListingPage() {
  const [search, setSearch] = useState("");

 
  const gyms = [
    { id: 1, name: "PowerHouse Gym", location: "Pune", rating: 4.5, maps: "https://maps.google.com/?q=PowerHouse+Gym+Pune" },
    { id: 2, name: "Fitness Pro", location: "Mumbai", rating: 4.2, maps: "https://maps.google.com/?q=Fitness+Pro+Mumbai" },
    { id: 3, name: "Iron Paradise", location: "Delhi", rating: 4.8, maps: "https://maps.google.com/?q=Iron+Paradise+Delhi" },
  ];

  const filteredGyms = gyms.filter((gym) =>
    gym.name.toLowerCase().includes(search.toLowerCase())
  );


  const handleBooking = (gymName) => {
    alert(`Booking initiated for ${gymName}`);
  };


  const handleShowLocation = (mapsUrl) => {
    window.open(mapsUrl, "_blank");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Find Your Gym</h2>

    
      <input
        type="text"
        placeholder="Search gyms..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.cardContainer}>
        {filteredGyms.map((gym) => (
          <div key={gym.id} style={styles.card}>
            <h3 style={styles.cardTitle}>{gym.name}</h3>
            <p style={styles.cardText}>📍 {gym.location}</p>
            <p style={styles.cardText}>⭐ {gym.rating}</p>

       
            <div style={styles.buttonGroup}>
              <button
                style={{ ...styles.button, background: "#4CAF50" }}
                onClick={() => handleBooking(gym.name)}
              >
                Book Now
              </button>
              <button
                style={{ ...styles.button, background: "#007bff" }}
                onClick={() => handleShowLocation(gym.maps)}
              >
                Show Location
              </button>
            </div>
          </div>
        ))}

        {filteredGyms.length === 0 && <p>No gyms found</p>}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "auto",
    padding: "20px",
  },
  heading: {
    textAlign: "center",
    fontSize: "24px",
    marginBottom: "20px",
  },
  search: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  cardContainer: {
    display: "grid",
    gap: "15px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  cardTitle: {
    fontSize: "18px",
    marginBottom: "5px",
  },
  cardText: {
    margin: "5px 0",
  },
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "10px",
  },
  button: {
    flex: 1,
    margin: "0 5px",
    padding: "8px 12px",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
};
