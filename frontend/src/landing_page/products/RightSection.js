import React from "react";

function RightSection({ productName, productDescription }) {
  return (
    <section className="container product-feature product-feature--reverse">
      <div className="product-feature__visual" aria-hidden="true">
        <div className="product-stat-card">
          <span className="product-window__eyebrow">PORTFOLIO / DEMO</span>
          <strong>₹4,86,320</strong>
          <span className="market-up">+1.86% this period</span>
          <div className="product-stat-card__bars"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
      </div>
      <div className="product-feature__copy">
        <p className="eyebrow">Understand your activity</p>
        <h2>{productName}</h2>
        <p>{productDescription}</p>
      </div>
    </section>
  );
}

export default RightSection;
