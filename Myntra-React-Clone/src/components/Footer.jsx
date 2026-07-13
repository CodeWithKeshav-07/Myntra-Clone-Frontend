import { PiCopyrightLight } from "react-icons/pi";

const Footer = () => {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-links">
          <h3>Online Shopping</h3>
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#kids">Kids</a>
          <a href="#home">Home</a>
          <a href="#beauty">Beauty</a>
          <a href="#genz">Genz</a>
          <a href="#">Gift Cards</a>
          <a href="#">Myntra Insider</a>
        </div>
        <div className="footer-links">
          <h3>Customer Policy</h3>
          <a href="#">Contact Us</a>
          <a href="#">FAQ</a>
          <a href="#">T&C</a>
          <a href="#">Terms of Use</a>
          <a href="#">Tracking Order</a>
          <a href="#">Shipping</a>
          <a href="#">Cncellation Policy</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Grievance Redressal</a>
          <a href="#">Connect App</a>
        </div>
        <div className="footer-links">
          <h3>Useful Links</h3>
          <a href="#">Blogs</a>
          <a href="#">Careers</a>
          <a href="#">Site Map</a>
          <a href="#">Corporate Information</a>
          <a href="#">Whitehat</a>
          <a href="#">ClearTrip</a>
          <a href="#">Myntra Global</a>
        </div>
      </div>

      <hr />

      <div id="copyright">
        <PiCopyrightLight />
        2026 www.myntra.com.All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
