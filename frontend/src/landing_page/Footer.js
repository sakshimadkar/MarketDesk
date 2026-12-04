import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link className="brand" to="/">
              <span className="brand-mark" aria-hidden="true">M</span>
              <span>MarketDesk</span>
            </Link>
            <p>A calm, transparent workspace for exploring the markets.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <Link to="/product">Platform</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/about">About us</Link>
          </div>
          <div>
            <h2>Account</h2>
            <Link to="/signup">Create an account</Link>
            <Link to="/login">Log in</Link>
            <Link to="/support">Help center</Link>
          </div>
        </div>
        <div className="site-footer__notice">
          <p>
            MarketDesk is an educational demo interface. It is not a brokerage,
            does not provide investment advice, and does not place real trades.
            Sample balances and market values are illustrative only.
          </p>
          <span>© {new Date().getFullYear()} MarketDesk Demo</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
