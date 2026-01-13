import "./Contact.css";

function Contact() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-about">
          <h2 className="footer-logo">FOODIE</h2>

          <div className="footer-info">
            <p>📍 Hyderabad, India</p>
            <p>📞 +91 9XXXXXXXXX</p>
            <p>📧 foodies@gmail.com</p>
            <p>⏰ 10:00 AM – 11:00 PM</p>
  
          </div>

          
        </div>

        {/* Important Links (ONLY ONE TIME) */}
        <div className="footer-links">
          <h3>Important Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Services</p>
          <p>Login</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Foodies Restaurant. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Contact;
