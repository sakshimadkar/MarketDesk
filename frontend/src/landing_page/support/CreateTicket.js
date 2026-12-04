import React from "react";

const answers = [
  {
    question: "Does the demo place real trades?",
    answer: "No. Orders and balances in MarketDesk are illustrative and are not sent to an exchange.",
  },
  {
    question: "Why are my market values changing?",
    answer: "The dashboard uses sample values to demonstrate how a live market workspace could behave.",
  },
  {
    question: "How do I create an account?",
    answer: "Use the signup page to create a demo profile. A running backend and configured database are required.",
  },
  {
    question: "Where can I see my activity?",
    answer: "After opening the dashboard, use the Orders, Holdings and Positions tabs in the top navigation.",
  },
];

function CreateTicket() {
  return (
    <section className="container help-section" id="help-topics">
      <div className="section-heading">
        <p className="eyebrow">Common questions</p>
        <h2>Quick answers to get you moving.</h2>
      </div>
      <div className="help-list">
        {answers.map(({ question, answer }) => (
          <details className="help-item" key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default CreateTicket;
