
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>OmniAI</h2>

      <nav>

        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/text-ai">
          Text AI
        </NavLink>

        <NavLink to="/image-ai">
          Image AI
        </NavLink>

        <NavLink to="/history">
          History
        </NavLink>

        <NavLink to="/settings">
          Settings
        </NavLink>

      </nav>

    </div>
  );
}

export default Sidebar;
