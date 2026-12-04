import React from "react";
import { Link } from "react-router-dom";

function Education() {
  return (
    <section className="container learning-section">
      <div className="learning-section__visual" aria-hidden="true">
        <div className="learning-note">
          <span className="learning-note__tag">FIELD NOTES / 01</span>
          <strong>Understand the instrument before the order.</strong>
          <span className="learning-note__line" />
          <span className="learning-note__line learning-note__line--short" />
          <span className="learning-note__line" />
        </div>
      </div>
      <div className="learning-section__copy">
        <p className="eyebrow">Learn at your pace</p>
        <h2>Good decisions start with good context.</h2>
        <p>
          Use our learning hub to get familiar with common market terms, order
          types and the numbers shown in your portfolio.
        </p>
        <Link className="text-link" to="/support">Visit the help center <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

export default Education;
