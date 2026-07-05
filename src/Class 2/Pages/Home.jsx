import "./Home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const [status, setStatus] = useState(false);
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adult, setAdult] = useState(1);
  const [children, setChildren] = useState(0);

  function handleSearch() {
    if (!location.trim()) {
      alert("Please enter a destination");
      return;
    }

    navigate("/search", {
      state: {
        location,
        checkIn,
        checkOut,
        adult,
        children,
      },
    });
  }

  return (
    <>
      {/* Hero Section */}

      <section className="hero">
        <div className="overlay"></div>

        <div className="hero-content">

          <h1>Luxury Hotels & Resorts</h1>

          <p>
            Discover amazing hotels, resorts and villas at the best prices.
          </p>

          <div className="search-card">

            <input
              type="text"
              placeholder="📍 Destination"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />

            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
            />

            <div
              className="guest-box"
              onClick={() => setStatus(!status)}
            >
              👨 Adults: {adult} | 👶 Children: {children}

              {status && (
                <div className="dropdown">

                  <Counter
                    title="Adults"
                    value={adult}
                    setValue={setAdult}
                    min={1}
                  />

                  <Counter
                    title="Children"
                    value={children}
                    setValue={setChildren}
                    min={0}
                  />

                </div>
              )}
            </div>

            <button
              className="search-btn"
              onClick={handleSearch}
            >
              Search Hotels
            </button>

          </div>

        </div>
      </section>

      {/* Featured Hotels */}

      <section className="featured">

        <h2>Featured Hotels</h2>

        <p>Our most popular luxury hotels.</p>

        <div className="hotel-container">

          <div className="hotel-card">

            <img
              src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg"
              alt="Hotel"
            />

            <div className="hotel-info">

              <h3>Royal Palace</h3>

              <p>📍 Jaipur</p>

              <span>⭐⭐⭐⭐⭐</span>

              <h4>₹4,999 / Night</h4>

              <button>View Details</button>

            </div>

          </div>

          <div className="hotel-card">

            <img
              src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg"
              alt="Hotel"
            />

            <div className="hotel-info">

              <h3>Ocean View Resort</h3>

              <p>📍 Goa</p>

              <span>⭐⭐⭐⭐☆</span>

              <h4>₹6,299 / Night</h4>

              <button>View Details</button>

            </div>

          </div>
                    <div className="hotel-card">

            <img
              src="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg"
              alt="Hotel"
            />

            <div className="hotel-info">

              <h3>Mountain Escape</h3>

              <p>📍 Manali</p>

              <span>⭐⭐⭐⭐⭐</span>

              <h4>₹5,499 / Night</h4>

              <button>View Details</button>

            </div>

          </div>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why-us">

        <h2>Why Choose Royal Nest?</h2>

        <div className="features">

          <div className="feature-box">
            <h3>🏨 Luxury Rooms</h3>
            <p>
              Experience premium comfort with modern luxury rooms.
            </p>
          </div>

          <div className="feature-box">
            <h3>💰 Best Price</h3>
            <p>
              We provide the best prices with exciting offers.
            </p>
          </div>

          <div className="feature-box">
            <h3>⭐ Top Rated</h3>
            <p>
              Stay at highly rated hotels trusted by thousands.
            </p>
          </div>

          <div className="feature-box">
            <h3>📞 24/7 Support</h3>
            <p>
              Our support team is always available for you.
            </p>
          </div>

        </div>

      </section>

    </>
  );
}

function Counter({ title, value, setValue, min }) {

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "15px",
      }}
    >

      <span>{title}</span>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >

        <button
          onClick={() => setValue(Math.max(min, value - 1))}
          style={{
            width: "32px",
            height: "32px",
            border: "none",
            borderRadius: "50%",
            background: "#0f172a",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          -
        </button>

        <span>{value}</span>

        <button
          onClick={() => setValue(value + 1)}
          style={{
            width: "32px",
            height: "32px",
            border: "none",
            borderRadius: "50%",
            background: "#FFD700",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          +
        </button>

      </div>

    </div>

  );

}