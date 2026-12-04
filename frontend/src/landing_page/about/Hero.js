import React from "react";

function Hero() {
  return (
    <section className="container page-intro">
      <p className="eyebrow">About MarketDesk</p>
      <h1>Better context for every market decision.</h1>
      <p>
        MarketDesk is a learning-focused investing interface built to make
        market information feel more approachable. This project uses
        illustrative data and simulated flows so you can explore the experience
        without placing real trades.
      </p>
      <div className="about-principles">
        <article>
          <span>01</span>
          <h2>Clarity</h2>
          <p>Put the numbers that matter where they are easy to find.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Control</h2>
          <p>Keep navigation and portfolio actions predictable.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Learning</h2>
          <p>Make it safe to understand how a trading workspace fits together.</p>
        </article>
      </div>
    </section>
  );
}

export default Hero;
