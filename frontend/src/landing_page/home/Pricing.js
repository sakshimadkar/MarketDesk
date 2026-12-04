import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="container pricing-teaser">
      <div>
        <p className="eyebrow">Simple by design</p>
        <h2>Transparent tools. No surprises.</h2>
        <p>Review the demo pricing overview and learn how each feature is represented.</p>
      </div>
      <div className="pricing-teaser__amount">
        <strong>Demo</strong>
        <span>No real fees or trades</span>
      </div>
      <Link className="text-link" to="/pricing">View pricing details <span aria-hidden="true">→</span></Link>
    </section>
  );
}

export default Pricing;
