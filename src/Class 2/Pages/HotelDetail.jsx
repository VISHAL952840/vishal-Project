
import "./HotelDetail.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function HotelDetail() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    async function fetchHotel() {
      const res = await fetch(
        "https://demohotelsapi.pythonanywhere.com/hotels"
      );

      const data = await res.json();

      const singleHotel = data.data.find(
        (item) => item.id == id
      );

      setHotel(singleHotel);
    }

    fetchHotel();
  }, [id]);

  if (!hotel) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <section className="detail-container">

      <h1 className="hotel-title">{hotel.name}</h1>

      <div className="detail-card">

        <div className="image-section">

          <img
            src={hotel.thumbnail}
            alt={hotel.name}
          />

        </div>

        <div className="info-section">

         <div className="rating">
  {"⭐".repeat(Math.round(hotel.rating))}
  <span> ({hotel.rating})</span>
</div>

          <h2>₹ {(hotel.price ).toLocaleString()} / Night</h2>

          <p>
            📍 <strong>{hotel.location}</strong>
          </p>

          <p className="description">
            {hotel.description}
          </p>

          <div className="amenities">

            <h3>Amenities</h3>

            <ul>
              <li>✅ Free WiFi</li>
              <li>✅ Swimming Pool</li>
              <li>✅ Free Breakfast</li>
              <li>✅ Parking</li>
              <li>✅ Air Conditioning</li>
              <li>✅ 24×7 Room Service</li>
            </ul>

          </div>

          <button className="book-btn">
            Book Now
          </button>

        </div>

      </div>

    </section>
  );
}