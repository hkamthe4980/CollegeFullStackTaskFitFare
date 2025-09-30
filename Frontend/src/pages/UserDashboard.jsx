import React from "react";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

  const goToGyms = () => {
    navigate("/gyms");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Welcome to User Dashboard</h2>
      <p style={styles.text}>You are successfully logged in 🎉</p>
      <button style={styles.button} onClick={goToGyms}>
        View Gyms
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "auto",
    textAlign: "center",
    padding: "20px",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  text: {
    marginBottom: "20px",
    fontSize: "16px",
  },
  button: {
    background: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
