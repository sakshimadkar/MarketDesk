import React, { useState, useEffect } from "react";
import axios from "axios";
import { DoughnutChart } from "./DoughnutChart";

const Summary = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  const [holdingsError, setHoldingsError] = useState("");

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/allHoldings`)
      .then((res) => setAllHoldings(res.data))
      .catch((requestError) => {
        setHoldingsError(`Could not load holdings: ${requestError.message}`);
      });
  }, []);

  const totalInvestment = allHoldings.reduce((acc, stock) => acc + stock.avg * stock.qty, 0);
  const currentValue = allHoldings.reduce((acc, stock) => acc + stock.price * stock.qty, 0);
  const pnl = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;
  const chartData = {
    labels: allHoldings.map((stock) => stock.name),
    datasets: [
      {
        data: allHoldings.map((stock) => stock.price * stock.qty),
        backgroundColor: [
          "rgba(237, 107, 50, 0.75)",
          "rgba(40, 116, 200, 0.7)",
          "rgba(23, 134, 91, 0.65)",
          "rgba(105, 121, 145, 0.6)",
          "rgba(231, 173, 86, 0.75)",
          "rgba(179, 105, 174, 0.65)",
        ],
        borderWidth: 0,
        hoverOffset: 7,
      },
    ],
  };

  return (
    <>
      <div className="username">
        <p className="eyebrow">Portfolio overview</p>
        <h1>Your portfolio.</h1>
        <p className="summary-subtitle">A quick look at your simulated account.</p>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Account balance</p>
          <span className="demo-label">DEMO VALUES</span>
        </span>

        <div className="data">
          <div className="first">
            <h3>4,043.10</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>0</span>{" "}
            </p>
            <p>
              Opening balance <span>4,043.10</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        {holdingsError && (
          <p className="request-error" role="alert">{holdingsError}</p>
        )}
        <div className="summary-chart">
          <div>
            <p className="eyebrow">Portfolio composition</p>
            <h2>Holdings at a glance</h2>
          </div>
          {allHoldings.length ? (
            <DoughnutChart data={chartData} />
          ) : (
            <p className="chart-empty">Holdings will appear here when available.</p>
          )}
        </div>
      </div>

      <div className="section">
        <span>
          <p>Holdings ({allHoldings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnl >= 0 ? "profit" : "loss"}>
              {pnl.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              <small>{pnlPercent >= 0 ? "+" : ""}{pnlPercent.toFixed(2)}%</small>{" "}
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{currentValue.toLocaleString()}</span>{" "}
            </p>
            <p>
              Investment <span>{totalInvestment.toLocaleString()}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
