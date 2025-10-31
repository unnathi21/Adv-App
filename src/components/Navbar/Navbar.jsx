import React, { useState } from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';


const Navbar = ({ setShowLogin }) => {
  const [Advices, setAdvices] = useState("home");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/"); // ✅ redirect to home
  };

  return (
    <div className="navbar">
      <img
        src={assets.Advicelogo}
        alt="logo"
        className="logo"
        width={100}
        height={100}
      />
      <ul className="navbar-Advices">
        <Link
          to="/"
          onClick={() => setAdvices("Home")}
          className={Advices === "Home" ? "active" : ""}
        >
          Home
        </Link>
        <a
          href="#explore-Advice"
          onClick={() => setAdvices("Advices")}
          className={Advices === "Advices" ? "active" : ""}
        >
          Advices
        </a>
        <a
          href="#app-download"
          onClick={() => setAdvices("Mobile-app")}
          className={Advices === "Mobile-app" ? "active" : ""}
        >
          Mobile-app
        </a>
        <a
          href="#footer"
          onClick={() => setAdvices("Contact-us")}
          className={Advices === "Contact-us" ? "active" : ""}
        >
          Contact us
        </a>
        {/* ✅ New Quotes link */}
        <Link
          to="/quotes"
          onClick={() => setAdvices("Quotes")}
          className={Advices === "Quotes" ? "active" : ""}
        >
           Quotes
        </Link>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          <div className="dot"></div>
        </div>

        {!token ? (
          <button onClick={() => setShowLogin(true)}>sign in</button>
        ) : (
          <div className="navbar-profile">
            <img src={assets.profile_icon} alt="" />
            <ul className="nav-profile-dropdown">
              <li onClick={logout}>
                <img src={assets.logout_icon} alt="" />
                <p>logout</p>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
