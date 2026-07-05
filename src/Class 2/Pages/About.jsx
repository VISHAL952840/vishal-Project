export default function About() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👑 Royal Nest Hotels</h1>

      <p style={styles.subtitle}>
        Welcome to <b>Royal Nest</b> — a premium hotel booking platform where
        comfort meets luxury. We help you find the best stays at the best prices.
      </p>

      {/* Images */}
      <div style={styles.imageGrid}>
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
          alt="hotel"
          style={styles.image}
        />
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
          alt="room"
          style={styles.image}
        />
        <img
          src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
          alt="lobby"
          style={styles.image}
        />
      </div>

      {/* Mission */}
      <div style={styles.card}>
        <h2>🌟 Our Mission</h2>
        <p>
          To provide every traveler a royal experience with comfort, safety,
          and affordability across India and beyond.
        </p>
      </div>

      {/* Why Us */}
      <div style={styles.card}>
        <h2>💡 Why Choose Royal Nest?</h2>
        <ul>
          <li>✔ Luxury & budget hotels in one place</li>
          <li>✔ Verified & trusted properties</li>
          <li>✔ Best price guarantee</li>
          <li>✔ 24/7 customer support</li>
        </ul>
      </div>

      {/* Footer */}
      <p style={styles.footer}>
        ✈️ Travel better. Stay smarter. Experience Royal Nest.
      </p>
    </div>
  )
}
const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "1000px",
    margin: "auto",
    textAlign: "center",
    background: "#f4f6f8",
  },

  title: {
    fontSize: "42px",
    color: "#1f2a44",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "30px",
  },

  imageGrid: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "30px",
  },

  image: {
    width: "300px",
    height: "200px",
    borderRadius: "12px",
    objectFit: "cover",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
  },

  card: {
    background: "#fff",
    padding: "20px",
    margin: "15px 0",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    textAlign: "left",
  },

  footer: {
    marginTop: "30px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#1f2a44",
  },
}