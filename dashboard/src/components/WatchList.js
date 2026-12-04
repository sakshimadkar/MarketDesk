import React, { useContext, useState } from "react";
import GeneralContext from "./GeneralContext";
import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnutChart";

const colors = [
  "rgba(237, 107, 50, 0.75)",
  "rgba(40, 116, 200, 0.7)",
  "rgba(23, 134, 91, 0.65)",
  "rgba(105, 121, 145, 0.6)",
  "rgba(231, 173, 86, 0.75)",
  "rgba(179, 105, 174, 0.65)",
];

const WatchList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const chartData = {
    labels: filteredWatchlist.map((stock) => stock.name),
    datasets: [
      {
        label: "Illustrative price",
        data: filteredWatchlist.map((stock) => stock.price),
        backgroundColor: filteredWatchlist.map((_, index) => colors[index % colors.length]),
        borderWidth: 0,
        hoverOffset: 7,
      },
    ],
  };

  return (
    <aside className="watchlist-container">
      <div className="watchlist-heading">
        <div>
          <h2>Watchlist</h2>
          <span>{filteredWatchlist.length} instruments</span>
        </div>
        <span className="demo-label">DEMO</span>
      </div>
      <label className="search-container">
        <span className="visually-hidden">Search instruments</span>
        <input
          type="search"
          name="search"
          placeholder="Search instruments"
          className="search"
          onChange={(event) => setSearchTerm(event.target.value)}
          value={searchTerm}
        />
      </label>

      {filteredWatchlist.length > 0 ? (
        <ul className="list">
          {filteredWatchlist.map((stock) => (
            <WatchListItem stock={stock} key={stock.name} />
          ))}
        </ul>
      ) : (
        <p className="watchlist-empty">No instruments match "{searchTerm}".</p>
      )}

      <div className="watchlist-chart">
        <h3>Watchlist mix</h3>
        {filteredWatchlist.length > 0 ? (
          <DoughnutChart data={chartData} showLegend={false} />
        ) : (
          <p>Clear the search to see this chart.</p>
        )}
      </div>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      className="watchlist-item"
      tabIndex={0}
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
      onFocus={() => setShowWatchlistActions(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setShowWatchlistActions(false);
        }
      }}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="item-info">
          <span className={stock.isDown ? "down" : "up"}>{stock.percent}</span>
          <span
            className={`quote-direction ${stock.isDown ? "quote-direction--down" : "quote-direction--up"}`}
            role="img"
            aria-label={stock.isDown ? "Down" : "Up"}
          />
          <span className="price">{stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const { openOrderWindow } = useContext(GeneralContext);

  return (
    <span className="actions">
      <button type="button" className="buy" onClick={() => openOrderWindow(uid, "BUY")}>
        Buy
      </button>
      <button type="button" className="sell" onClick={() => openOrderWindow(uid, "SELL")}>
        Sell
      </button>
    </span>
  );
};
