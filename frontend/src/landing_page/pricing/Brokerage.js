import React from "react";

function Brokerage() {
  return (
    <section className="container pricing-detail">
      <div>
        <p className="eyebrow">What to expect</p>
        <h2>This project is a product demo.</h2>
        <p>
          Values shown across the site are examples for exploring the user
          experience. They are not an offer, a fee schedule or a promise of
          brokerage services.
        </p>
      </div>
      <div className="pricing-detail__list">
        <p><span>01</span> Sample balances are illustrative.</p>
        <p><span>02</span> Demo orders do not reach an exchange.</p>
        <p><span>03</span> No payments or real funds are handled.</p>
      </div>
    </section>
  );
}

export default Brokerage;
