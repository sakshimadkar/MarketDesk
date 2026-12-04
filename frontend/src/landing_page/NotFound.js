import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container not-found">
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page is not in the workspace.</h1>
      <p>Check the link or return to the MarketDesk home page.</p>
      <Link className="button button--primary" to="/">Go to home</Link>
    </section>
  );
}

export default NotFound;
