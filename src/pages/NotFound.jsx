
import { useNavigate } from "react-router-dom";
import "../styles/notfound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <h1>404</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist
          or may have been moved.
        </p>

        <div className="notfound-actions">
          <button onClick={() => navigate("/")}>
            Back to Home
          </button>

          <button
            className="back-btn"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
