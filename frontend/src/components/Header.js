import React from "react";
import { Link } from "react-router-dom";
import { FaTwitter } from "react-icons/fa";

const Header = () => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <FaTwitter size={28} className="me-2 text-primary" />
            <span className="fw-bold">Twitter Sentiment Analyzer</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/analyze-single">
                  Single Tweet
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/analyze-bulk">
                  Bulk Tweets
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link fw-bold" to="/dashboard">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
