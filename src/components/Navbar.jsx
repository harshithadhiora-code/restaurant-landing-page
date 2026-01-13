import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left */}
      <div className="navbar-left">
        <img src={logo} alt="Foodies Logo" className="navbar-logo" />
      </div>

      {/* Right */}
      <ul className="navbar-links">
        <li className="nav-item">Home</li>
        <li className="nav-item">About Us</li>
        <li className="nav-item">Contact Us</li>
        <li className="nav-item account-btn">My Account</li>
      </ul>
    </nav>
  );
}

export default Navbar;
