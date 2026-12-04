import React from "react";

function Awards() {
  return (
    <section className="container feature-strip">
      <div className="feature-strip__intro">
        <span className="feature-strip__icon">01</span>
        <div>
          <h2>Everything in one view</h2>
          <p>Keep watchlists, orders and holdings close at hand.</p>
        </div>
      </div>
      <div className="feature-strip__intro">
        <span className="feature-strip__icon">02</span>
        <div>
          <h2>Designed for focus</h2>
          <p>Useful information, without the unnecessary noise.</p>
        </div>
      </div>
      <div className="feature-strip__intro">
        <span className="feature-strip__icon">03</span>
        <div>
          <h2>Practice safely</h2>
          <p>Explore the interface using illustrative demo values.</p>
        </div>
      </div>
    </section>
  );
}

export default Awards;
