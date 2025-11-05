// src/pages/Cryptos.js
import React from 'react';
import CryptoList from '../components/CryptoList';
import Navbar from '../components/Navbar';

const Cryptos = () => {
  return (
    <div>
      <Navbar/>
      <h1>Cryptocurrency Page</h1>
      <CryptoList />
    </div>
  );
};

export default Cryptos;
