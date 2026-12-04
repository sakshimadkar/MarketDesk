import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="container signup-banner">
      <div>
        <p className="eyebrow">Start with a demo</p>
        <h2>See your portfolio with fresh eyes.</h2>
        <p>Create a sample account and explore the MarketDesk experience.</p>
      </div>
      <Link className="button button--primary" to="/signup">Create demo account</Link>
    </section>
  );
}

export default OpenAccount;
