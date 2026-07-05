import "./Offers.css";

export default function Offers() {
  const offers = [
    {
      id: 1,
      title: "Summer Special",
      discount: "50% OFF",
      image:
        "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
      code: "SUMMER50",
    },
    {
      id: 2,
      title: "Weekend Escape",
      discount: "40% OFF",
      image:
        "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg",
      code: "WEEKEND40",
    },
    {
      id: 3,
      title: "Luxury Stay",
      discount: "30% OFF",
      image:
        "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg",
      code: "LUX30",
    },
  ];

  return (
    <>
      {/* Hero */}

      <section className="offer-hero">
        <div className="offer-overlay">
          <h1 style={{ color: "White" }}>🔥 Exclusive Hotel Offers</h1>
          <p>Save more on your next luxury stay.</p>
        </div>
      </section>

      {/* Offers */}

      <section className="offers-container">
        <h2>Today's Best Deals</h2>

        <div className="offer-grid">
          {offers.map((item) => (
            <div className="offer-card" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="offer-content">
                <h3>{item.title}</h3>

                <h1>{item.discount}</h1>

                <p>
                  Use Coupon :
                  <strong> {item.code}</strong>
                </p>

                <button>Claim Offer</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bank Offers */}

      <section className="bank-offers">

        <h2>🏦 Bank Offers</h2>

        <div className="bank-grid">

          <div className="bank-card">
            <h3>HDFC Bank</h3>
            <p>Get Instant ₹2000 OFF on Hotel Booking.</p>
          </div>

          <div className="bank-card">
            <h3>ICICI Bank</h3>
            <p>10% Cashback on Credit Card Payments.</p>
          </div>

          <div className="bank-card">
            <h3>SBI Card</h3>
            <p>Flat ₹1500 OFF on bookings above ₹8000.</p>
          </div>

        </div>

      </section>
    </>
  );
}