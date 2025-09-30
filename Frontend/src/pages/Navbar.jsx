import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>🏋️ GymApp</div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Login
        </Link>
        <Link to="/register" style={styles.link}>
          Register
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1E1E2F",
    padding: "12px 20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "white",
    letterSpacing: "1px",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
  link: {
    textDecoration: "none",
    color: "#fff",
    fontSize: "16px",
    padding: "6px 12px",
    borderRadius: "6px",
    backgroundColor: "#4CAF50",
    transition: "0.3s",
  },
};
