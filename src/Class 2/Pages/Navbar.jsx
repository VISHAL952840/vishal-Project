import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaHeart, FaSearch, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";


export default function Navbar() {
  const data = useSelector((state) => state.wishlist);

  return (
    <nav className="navbar">

      {/* Logo */}

      <div className="logo-section">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3009/3009489.png"
          alt="Royal Nest"
          className="logo"
        />

        <div>
          <h2>Royal Nest</h2>
          <small>Luxury Hotel Booking</small>
        </div>
      </div>

      {/* Menu */}

      <div className="nav-menu">
        <Link to="/" className="nav-link">
          Home
        </Link>

        <Link to="/allHotels" className="nav-link">
          Hotels
        </Link>

        <Link to="/Offers" className="nav-link">
          Offers
        </Link>

        <Link to="/about" className="nav-link">
          About
        </Link>

        <Link to="/contact" className="nav-link">
          Contact
        </Link>
      </div>

      {/* Right Side */}

      <div className="right-section">

        <div className="search-box">
          <FaSearch color="#555" />
          <input type="text" placeholder="Search Hotels..." />
        </div>

        <Link to="/wishlist" className="wishlist">
          <FaHeart />

          <span>{data.length}</span>
        </Link>

        <button className="login-btn">
          <FaUserCircle />
          Login
        </button>

      </div>

    </nav>
  );
}