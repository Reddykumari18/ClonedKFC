import React from "react";
class About extends React.Component {
  render() {
    return (
      <div className="deals-container">
        <h2 className="deals-title">SAVE MORE AS YOU ORDER</h2>

        <div className="deals-list">
          {/* Deal 1 */}
          <div className="deal-item">
            <img
              src="https://online.kfc.co.in/static/media/offer1.9a6a2c1b.jpg"
              alt="Free Classic Zinger"
            />
            <div className="deal-info">
              <h3>FREE CLASSIC ZINGER</h3>
              <p>Min. Order Value 499</p>
              <span className="view">View Details</span>
            </div>
            <button className="apply-btn">Apply Offer</button>
          </div>

          {/* Deal 2 */}
          <div className="deal-item">
            <img
              src="https://online.kfc.co.in/static/media/offer2.4e0c62b6.jpg"
              alt="2 PC Hot & Crispy"
            />
            <div className="deal-info">
              <h3>2 PC HOT & CRISPY CHICKEN @ ₹99</h3>
              <p>Min. Order Value 499</p>
              <span className="view">View Details</span>
            </div>
            <button className="apply-btn">Apply Offer</button>
          </div>

          {/* Deal 3 */}
          <div className="deal-item">
            <img
              src="https://online.kfc.co.in/static/media/offer3.7c1c90a6.jpg"
              alt="Upto 100 Off"
            />
            <div className="deal-info">
              <h3>UPTO ₹100 OFF</h3>
              <p>Min. Order Value 699</p>
              <span className="view">View Details</span>
            </div>
            <button className="apply-btn">Apply Offer</button>
          </div>
        </div>
      </div>
    );
  }
}

export default About;