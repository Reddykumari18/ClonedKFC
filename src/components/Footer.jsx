import React from "react";
class Footer extends React.Component {
  render() {
    return (
      <footer className="footer">
        <div className="footer-top">
          {/* Column 1 */}
          <div className="footer-col">
            <h4>Legal</h4>
            <p>Terms and Conditions</p>
            <p>Privacy Policy</p>
            <p>Disclaimer</p>
            <p>Caution Notice</p>
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <h4>KFC India</h4>
            <p>About KFC</p>
            <p>KFC Care</p>
            <p>Careers</p>
            <p>Our Golden Past</p>
            <p>Responsible Disclosure</p>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <h4>KFC Food</h4>
            <p>Menu</p>
            <p>Order Lookup</p>
            <p>Gift Card</p>
            <p>Nutrition & Allergen</p>
          </div>

          {/* Column 4 */}
          <div className="footer-col">
            <h4>Support</h4>
            <p>Get Help</p>
            <p>Contact Us</p>
            <p>KFC Feedback</p>
            <p>Privacy Center</p>
          </div>

          {/* Column 5 */}
          <div className="footer-col">
            <h4>Find a KFC</h4>
            <p className="location">📍 Find a KFC</p>
          </div>

          {/* Column 6 */}
          <div className="footer-col">
            <h4>Get the App</h4>
            <div className="store-buttons">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
              />
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            Copyright © KFC Corporation 2025 All rights reserved
          </p>
          <div className="socials">
            <span>Instagram</span>
            <span>Facebook</span>
            <span>Twitter</span>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer;