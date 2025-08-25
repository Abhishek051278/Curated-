import React from "react";
import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm py-3">
      <div className="container">
        {/* Home Link */}
        <Link
          to="/"
          className="navbar-brand fs-2 fw-bold text-primary"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Home
        </Link>

        {/* Toggler button for mobile view */}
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

        {/* Navbar items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {/* Video Links */}
            <li className="nav-item m-1">
              <Link
                to="/all"
                className="nav-link fs-5 text-dark"
                aria-label="Video Links"
                style={{
                  fontFamily: "Roboto, sans-serif",
                  transition: "color 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.color = "#007bff")}
                onMouseOut={(e) => (e.target.style.color = "inherit")}
              >
                All Links
              </Link>
            </li>

            {/* Dropdown for Create - only shows in mobile view */}
            <li className="nav-item dropdown m-1">
              <a
                className="nav-link dropdown-toggle fs-5 text-dark"
                href="#"
                id="navbarDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{
                  fontFamily: "Roboto, sans-serif",
                  transition: "color 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.color = "#007bff")}
                onMouseOut={(e) => (e.target.style.color = "inherit")}
              >
                Create
              </a>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li>
                  <Link to="/create" className="dropdown-item">
                    Add a Video Card
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
          {isAuthenticated && (
            <span className="badge rounded-circle bg-primary text-white fs-5 mx-2">
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
          {isAuthenticated ? (
            <button
              className="btn btn-outline-danger ms-2"
              onClick={() =>
                logout({ logoutParams: { returnTo: window.location.origin } })
              }
            >
              Log Out
            </button>
          ) : (
            <button
              className="btn btn-outline-success ms-2"
              onClick={() => loginWithRedirect()}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
