import { Outlet, useNavigate } from "react-router-dom"

export default function Contact() {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📞 Contact Royal Nest</h1>

      <p style={styles.subtitle}>
        Need help? Reach us anytime through your preferred channel.
      </p>

      <div style={styles.buttonContainer}>
        <button style={styles.button} onClick={() => navigate("tp")}>
          📱 Telephone Support
        </button>

        <button style={styles.button} onClick={() => navigate("ig")}>
          📸 Instagram Support
        </button>

        <button style={styles.button} onClick={() => navigate("fb")}>
          📘 Facebook Support
        </button>
      </div>

      {/* Nested routes render here */}
      <div style={styles.outletBox}>
        <Outlet />
      </div>
    </div>
  )
}
const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    background: "#f4f6f8",
    minHeight: "30%",
  },

  title: {
    fontSize: "38px",
    color: "#1f2a44",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px",
  },

  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },

  button: {
    padding: "12px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    background: "#1f2a44",
    color: "white",
    transition: "0.3s",
  },

  outletBox: {
    marginTop: "20px",
    padding: "20px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },
}