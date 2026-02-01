import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>CyberSecure</h1>

      <div className="nav-links">
        <NavLink to="/" end className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/alerts" className="nav-link">
          Alerts
        </NavLink>

        <NavLink to="/users" className="nav-link">
          Users
        </NavLink>

        <NavLink to="/analytics" className="nav-link">
          Analytics
        </NavLink>

        <NavLink to="/notifications" className="nav-link">
          Notifications
        </NavLink>

        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
