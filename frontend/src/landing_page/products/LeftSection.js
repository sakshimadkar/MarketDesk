import React from "react";

function LeftSection({ productName, productDescription }) {
  return (
    <section className="container product-feature">
      <div className="product-feature__visual" aria-hidden="true">
        <div className="product-window">
          <div className="product-window__bar"><i /><i /><i /></div>
          <div className="product-window__content">
            <span className="product-window__eyebrow">MARKET OVERVIEW</span>
            <strong>Portfolio snapshot</strong>
            <div className="product-window__chart" />
            <div className="product-window__rows"><i /><i /><i /></div>
          </div>
        </div>
      </div>
      <div className="product-feature__copy">
        <p className="eyebrow">Explore the workspace</p>
        <h2>{productName}</h2>
        <p>{productDescription}</p>
      </div>
    </section>
  );
}

export default LeftSection;
