import React from "react";
class Navbar extends React.Component {
  render() {
    return (
      <>
        {/* Top Navbar */}
        <div className="top-navbar">
          <div className="left-section">
            <div className="logo">KFC</div>
            <span className="nav-item">Menu</span>
            <span className="nav-item">Deals</span>
          </div>

          <div className="right-section">
            <span className="location-text">
              Allow location access for local store menu and promos
            </span>
            <button className="location-btn">Set Location</button>
            <span className="signin">Sign In</span>
            <span className="bucket">🪣</span>
          </div>
        </div>

        {/* Order Strip */}
        <div className="order-bar">
          <span className="order-text">
            LET’S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
          </span>
          <button className="order-btn">Start Order</button>
        </div>
      </>
    );
  }
}

export default Navbar;