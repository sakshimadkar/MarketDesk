import React, { useState, useEffect } from "react";

import Menu from "./Menu";

const TopBar = () => {
  const [nifty, setNifty] = useState(19542.45);
  const [sensex, setSensex] = useState(64823.12);

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNifty((prev) => prev + (Math.random() - 0.5) * 5);
      setSensex((prev) => prev + (Math.random() - 0.5) * 15);
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const marketTime = new Date(
    time.getTime() + (330 + time.getTimezoneOffset()) * 60 * 1000
  );
  const hours = marketTime.getHours();
  const minutes = marketTime.getMinutes();
  const isMarketOpen = (hours > 9 || (hours === 9 && minutes >= 15)) && (hours < 15 || (hours === 15 && minutes <= 30));

  return (
    <header className="topbar-container">
      <div className="indices-container">
        <div className="market-clock">
          <span className="market-time">
            {time.toLocaleTimeString("en-IN", {
              timeZone: "Asia/Kolkata",
              hour: "numeric",
              minute: "2-digit",
              second: "2-digit",
            })} IST
          </span>
          <span className={`market-state ${isMarketOpen ? "market-state--open" : ""}`}>
            {isMarketOpen ? "Market open" : "Market closed"}
          </span>
        </div>
        <div className="nifty">
          <p className="index">NIFTY 50</p>
          <p className="index-points">{nifty.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        <div className="sensex">
          <p className="index">SENSEX</p>
          <p className="index-points">{sensex.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
        <span className="market-demo-note">Illustrative values</span>
      </div>

      <Menu />
    </header>
  );
};

export default TopBar;
