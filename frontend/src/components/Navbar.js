import "../styles/Navbar.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">CryptoInvestify</div>
      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="#">Portfolio</a></li>
        <li><a href="/cryptos">Cryptos</a></li>
        <li><a href="#">Payment</a></li>
        <li><a href="#">Login</a></li>
        <li><a href="#">Register</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
