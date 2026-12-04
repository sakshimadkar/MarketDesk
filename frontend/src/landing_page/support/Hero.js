import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="support-hero">
      <div className="container support-hero__inner">
        <p className="eyebrow">Help center</p>
        <h1>How can we help?</h1>
        <p>Find quick answers about the demo workspace and your sample account.</p>
        <Link className="button button--light" to="/signup">Create a demo account</Link>
      </div>
    </section>
  );
}

export default Hero;
