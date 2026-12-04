import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="home-hero">
      <div className="container home-hero__grid">
        <div className="home-hero__copy">
          <p className="eyebrow">A clearer view of your money</p>
          <h1>Invest with a little more <span>confidence.</span></h1>
          <p className="home-hero__lede">
            Explore a thoughtfully designed workspace for market data,
            watchlists and portfolio decisions.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--primary" to="/signup">Explore the demo</Link>
            <Link className="button button--text" to="/product">See the platform <span aria-hidden="true">→</span></Link>
          </div>
          <p className="home-hero__caption">A simulated experience for learning and product exploration.</p>
        </div>
        <div className="market-preview" aria-label="Illustrative market workspace">
          <div className="market-preview__top">
            <span className="market-preview__dot" />
            <span>MARKETDESK</span>
            <span className="market-preview__demo">DEMO DATA</span>
          </div>
          <div className="market-preview__summary">
            <div>
              <span className="market-preview__label">Portfolio value</span>
              <strong>₹8,42,650</strong>
            </div>
            <span className="market-preview__change">+2.42%</span>
          </div>
          <svg className="market-preview__chart" viewBox="0 0 520 150" role="img" aria-label="Illustrative portfolio chart">
            <defs>
              <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#ff8a4c" stopOpacity=".24" />
                <stop offset="100%" stopColor="#ff8a4c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 124 C30 118 36 96 65 100 S102 115 131 86 S172 92 197 75 S237 93 262 65 S303 73 326 52 S366 75 392 43 S432 59 454 28 S493 48 520 14 V150 H0Z" fill="url(#chartFill)" />
            <path d="M0 124 C30 118 36 96 65 100 S102 115 131 86 S172 92 197 75 S237 93 262 65 S303 73 326 52 S366 75 392 43 S432 59 454 28 S493 48 520 14" fill="none" stroke="#f47738" strokeWidth="3" />
          </svg>
          <div className="market-preview__watchlist">
            <div><span>INFY</span><strong>1,555.45</strong><em className="market-up">+1.24%</em></div>
            <div><span>HDFCBANK</span><strong>1,522.35</strong><em className="market-down">-0.38%</em></div>
            <div><span>TCS</span><strong>3,194.80</strong><em className="market-up">+0.76%</em></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
