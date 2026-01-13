import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-box">
          <h2>FOODIES</h2>
          <p>
            Foodies is your go-to destination for delicious, hygienic, and freshly
            prepared meals. We serve authentic flavors with quality ingredients
            to satisfy every food lover.
          </p>
          <p>📍 Noida, Uttar Pradesh, India</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ support@foodies.com</p>
        </div>

        {/* Middle Section */}
        <div className="footer-box">
          <h3>Important Links</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Our Services</li>
            <li>My Account</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li>Order Food</li>
            <li>Download App</li>
            <li>Testimonials</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Foodies Restaurant. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
