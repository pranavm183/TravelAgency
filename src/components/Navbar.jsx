import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Travel Agency</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
}

export default Navbar;