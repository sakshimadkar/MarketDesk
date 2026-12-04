import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="MarketDesk home">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>MarketDesk</span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
        </button>
        <nav
          className={`site-nav${isMenuOpen ? " site-nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <Link to="/product" onClick={closeMenu}>Platform</Link>
          <Link to="/pricing" onClick={closeMenu}>Pricing</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/support" onClick={closeMenu}>Support</Link>
          <Link className="site-nav__login" to="/login" onClick={closeMenu}>Log in</Link>
          <Link className="button button--primary site-nav__cta" to="/signup" onClick={closeMenu}>
            Open demo
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
