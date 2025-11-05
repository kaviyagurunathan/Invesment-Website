// src/pages/CryptoDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const CryptoDetail = () => {
  const { id } = useParams();
  const [crypto, setCrypto] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCrypto = async () => {
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);
        if (!res.ok) throw new Error('Failed to fetch crypto details');
        const data = await res.json();
        setCrypto(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchCrypto();
  }, [id]);

  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

  if (!crypto) return <div style={{ padding: '20px' }}>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{crypto.name} ({crypto.symbol.toUpperCase()})</h2>
      <img src={crypto.image.large} alt={crypto.name} width={100} />
      <p>Current Price: ${crypto.market_data.current_price.usd.toLocaleString()}</p>
      <p>Market Cap: ${crypto.market_data.market_cap.usd.toLocaleString()}</p>
      <p>24h High: ${crypto.market_data.high_24h.usd.toLocaleString()}</p>
      <p>24h Low: ${crypto.market_data.low_24h.usd.toLocaleString()}</p>
      <p
        dangerouslySetInnerHTML={{ __html: crypto.description.en ? crypto.description.en.split('. ')[0] + '.' : 'No description available.' }}
      />
    </div>
  );
};

export default CryptoDetail;
