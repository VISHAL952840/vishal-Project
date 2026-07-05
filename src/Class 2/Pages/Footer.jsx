import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-box">
          <h2>🏨 Royal Nest</h2>

          <p>
            Experience luxury, comfort and unforgettable hospitality.
            Book premium hotels, resorts and villas at the best prices.
          </p>
        </div>

        {/* Contact */}

        <div className="footer-box">

          <h3>Contact Us</h3>

          <p>📍 Mathura, Uttar Pradesh</p>

          <p>📞 +91 93897XXXXX</p>

          <p>✉️ support@royalnest.com</p>

          <p>🕒 24 × 7 Customer Support</p>

        </div>

        {/* Quick Links */}

        <div className="footer-box">

          <h3>Quick Links</h3>

          <a href="/">Home</a>

          <a href="/allHotels">Hotels</a>

          <a href="/wishlist">Wishlist</a>

          <a href="/contact">Contact</a>

        </div>

        {/* Social */}

        <div className="footer-box">

          <h3>Follow Us</h3>

          <p>📘 Facebook</p>

          <p>📷 Instagram</p>

          <p>🐦 Twitter</p>

          <p>💼 LinkedIn</p>

        </div>

      </div>

      <hr />

      <div className="copyright">

        <p>© 2026 Royal Nest. All Rights Reserved.</p>

        <p>Made with ❤️ using React</p>

      </div>

    </footer>
  );
}