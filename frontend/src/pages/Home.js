import React from "react";
import "../styles/home.css";
import Navbar from "../components/Navbar";
const bannerImg = "https://images.unsplash.com/photo-1612832021575-c02ff9c332e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60"; 
// Updated to a crypto-themed image (you can replace this URL)

const Home = () => {
  return (
    
    <div className="homepage-container">
     
     <Navbar/>

      <div className="home-content">
        <div className="text-section">
          <h1>
            Cryptocurrency <span className="highlight">Investment</span>
          </h1>
          <p>
            Learn to invest wisely in cryptocurrencies with real-time market data, insightful analytics, and smart tools to grow your portfolio.
          </p>
          <div className="cta-buttons">
            <button className="btn submit">Get Started</button> {/* Updated button text */}
            <button className="btn try">Explore Now</button> {/* Updated button text */}
          </div>
        </div>

        <div className="image-section">
          <img src={bannerImg} alt="Cryptocurrency Illustration" />
        </div>
      </div>
    </div>
  );
};

export default Home;
