import React from "react";
import { Link } from "react-router-dom";

const tools = [
  ["01", "Watchlists", "Follow a compact list of sample instruments."],
  ["02", "Orders", "Explore a clear order history and activity view."],
  ["03", "Holdings", "Review positions with cost and value context."],
];

function Universe() {
  return (
    <section className="container tools-section">
      <div className="section-heading">
        <p className="eyebrow">One connected experience</p>
        <h2>Explore the tools inside MarketDesk.</h2>
      </div>
      <div className="tools-grid">
        {tools.map(([number, title, description]) => (
          <article className="tool-card" key={title}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <Link className="button button--primary" to="/signup">Open the demo</Link>
    </section>
  );
}

export default Universe;
