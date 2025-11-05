// src/components/CryptoList.js
import React, { useState, useEffect } from 'react';
import { fetchCryptos } from '../api/crypto'; // your updated API fetch file
import '../styles/cryptos.css'; // create or update CSS accordingly
import { Link } from 'react-router-dom';

const CryptoList = () => {
  const [cryptos, setCryptos] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCryptos = async () => {
      try {
        const data = await fetchCryptos();
        setCryptos(data);
      } catch {
        setError("Failed to load crypto data");
      }
    };

    getCryptos();
  }, []);

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="crypto-container">
      <h2>Top Cryptocurrencies</h2>
      <div className="crypto-list">
        {cryptos.map((coin) => (
          <div key={coin.id} className="crypto-card">
            <h3>{coin.name} ({coin.symbol.toUpperCase()})</h3>
            <p>Price: ${coin.price.toLocaleString()}</p>
            <p>24h Change: {coin.price_change_percentage_24h?.toFixed(2)}%</p>
            <div className="crypto-actions">
              <button className="buy-btn">Buy</button>
              <button className="sell-btn">Sell</button>
              <Link to={`/cryptos/${coin.id}`} className="view-link">View Details</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CryptoList;
