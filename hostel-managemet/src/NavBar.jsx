import React from "react";
import { Link, useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  // Get user data from localStorage
  const userData = localStorage.getItem("user");

  const user = userData && userData !== "undefined"
    ? JSON.parse(userData)
    : null;

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      {/* Navbar */}

      <nav className="navbar navbar-expand-lg shadow-sm bg-white">
        <div className="container">

          {/* Logo */}

          <Link
            className="navbar-brand fw-bold text-primary"
            to="/"
          >
            <i className="fa-solid fa-building me-2"></i>
            Hostel Management
          </Link>

          {/* Mobile Toggle */}

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Content */}

          <div
            className="collapse navbar-collapse"
            id="navbarNavDropdown"
          >
            <ul className="navbar-nav ms-auto align-items-center">

              {/* Home */}

              <li className="nav-item">
                <Link
                  className="nav-link active fw-semibold"
                  to="/"
                >
                  Home
                </Link>
              </li>

              {/* About */}

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/about"
                >
                  About Us
                </Link>
              </li>

              {/* Contact */}

              <li className="nav-item">
                <Link
                  className="nav-link fw-semibold"
                  to="/contact"
                >
                  Contact Us
                </Link>
              </li>

              {/* If User NOT Logged In */}

              {!user && (
                <li className="nav-item dropdown">
                  <button
                    className="nav-link dropdown-toggle fw-semibold border-0 bg-transparent"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    Login
                  </button>

                  <ul className="dropdown-menu shadow border-0">
                    <li>
                      <Link
                        className="dropdown-item"
                        to="/login"
                      >
                        Student Login
                      </Link>
                    </li>

                    <li>
                      <Link
                        className="dropdown-item"
                        to="/warden-login"
                      >
                        Warden Login
                      </Link>
                    </li>
                  </ul>
                </li>
              )}

              {/* Profile Section */}

              {user && (
                <li className="nav-item dropdown ms-2">

                  <button
                    className="nav-link dropdown-toggle fw-semibold d-flex align-items-center border-0 bg-transparent"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="fa-solid fa-user-circle fs-4 text-primary me-2"></i>

                    {user.name}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end shadow border-0 p-3">

                    <li className="mb-2">
                      <strong>Name:</strong> {user.name}
                    </li>

                    <li className="mb-3">
                      <strong>Email:</strong> {user.email}
                    </li>

                    <li>
                      <button
                        onClick={handleLogout}
                        className="btn btn-danger w-100"
                      >
                        <i className="fa-solid fa-right-from-bracket me-2"></i>

                        Logout
                      </button>
                    </li>

                  </ul>

                </li>
              )}

            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default NavBar;