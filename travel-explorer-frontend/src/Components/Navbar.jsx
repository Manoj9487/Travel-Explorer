
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();

  const favorites = useSelector(
    state => state.favorites || []
  );

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("user"))
  );

  useEffect(() => {
    const updateLoginStatus = () => {
      setIsLoggedIn(
        Boolean(localStorage.getItem("user"))
      );
    };

    window.addEventListener("authChanged", updateLoginStatus);

    return () => {
      window.removeEventListener("authChanged", updateLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");

    setIsLoggedIn(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        <span className="logo-icon">✈</span>

        <span>
          Travel
          <span className="logo-highlight">
            Explorer
          </span>
        </span>
      </Link>

      <div className="nav-links">

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/destinations">
          Destinations
        </NavLink>

        <NavLink to="/favorites" className="favorite-link">
          Favorites

          <span className="favorite-count">
            {favorites.length}
          </span>
        </NavLink>

        {!isLoggedIn ? (
          <>
            <NavLink to="/register">
              Register
            </NavLink>

            <NavLink to="/login">
              Login
            </NavLink>
          </>
        ) : (
          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
