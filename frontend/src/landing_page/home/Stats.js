import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <section className="container value-section">
      <div className="value-section__copy">
        <p className="eyebrow">Built around your decisions</p>
        <h2>Tools that make the details easier to see.</h2>
        <p>
          A simple investing workspace should help you stay informed and in
          control. MarketDesk brings your market overview and portfolio tools
          together in one calm interface.
        </p>
        <Link className="text-link" to="/product">Explore the platform <span aria-hidden="true">→</span></Link>
      </div>
      <div className="value-cards">
        <article className="value-card">
          <span className="value-card__index">A</span>
          <h3>Clear portfolio view</h3>
          <p>See positions, average costs and illustrative performance at a glance.</p>
        </article>
        <article className="value-card">
          <span className="value-card__index">B</span>
          <h3>Watch what matters</h3>
          <p>Keep a focused list of the instruments you want to follow.</p>
        </article>
        <article className="value-card">
          <span className="value-card__index">C</span>
          <h3>Know what is simulated</h3>
          <p>Sample market data and order activity are clearly marked as demo content.</p>
        </article>
      </div>
    </section>
  );
}

export default Stats;
