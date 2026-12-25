
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/navbar.css";

function Navbar() {
  const [name, setName] = useState(
    localStorage.getItem("omniName") || "OmniAI User"
  );

  const [avatar, setAvatar] = useState(
    localStorage.getItem("omniAvatar") || "👨‍💻"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("omniEmail") || ""
  );

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  function updateProfile() {
    setName(localStorage.getItem("omniName") || "OmniAI User");
    setAvatar(localStorage.getItem("omniAvatar") || "👨‍💻");
    setEmail(localStorage.getItem("omniEmail") || "");
  }

  useEffect(() => {
    updateProfile();

    window.addEventListener("storage", updateProfile);
    window.addEventListener("profileUpdated", updateProfile);

    return () => {
      window.removeEventListener("storage", updateProfile);
      window.removeEventListener("profileUpdated", updateProfile);
    };
  }, []);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleSettings() {
    setIsOpen(false);
    navigate("/settings");
  }

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h2>OmniAI</h2>
      </div>

      <div className="navbar-profile-wrapper" ref={dropdownRef}>
        <button
          type="button"
          className="navbar-profile"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
        >
          <div className="navbar-user-info">
            <span>{name}</span>
            <small>AI Explorer</small>
          </div>

          <div className="navbar-avatar">
            {avatar}
          </div>
        </button>

        {isOpen && (
          <div className="profile-dropdown">
            <div className="dropdown-profile-info">
              <div className="dropdown-avatar">{avatar}</div>

              <div>
                <h3>{name}</h3>
                <p>{email || "No email added"}</p>
              </div>
            </div>

            <div className="dropdown-divider" />

            <Link
              to="/settings"
              onClick={() => setIsOpen(false)}
            >
              <span>👤</span> Profile Settings
            </Link>

            <button onClick={handleSettings}>
              <span>⚙️</span> Settings
            </button>

            <div className="dropdown-theme-info">
              <span>Appearance</span>
              <span>
                {localStorage.getItem("omniTheme") === "light"
                  ? "☀️ Light"
                  : "🌙 Dark"}
              </span>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
