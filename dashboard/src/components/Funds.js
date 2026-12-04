import React, { useState } from "react";

const Funds = () => {
  const [notice, setNotice] = useState("");

  return (
    <>
      <div className="funds">
        <div>
          <h1>Funds</h1>
          <p>Illustrative balances for this demo account.</p>
        </div>
        <div className="fund-actions">
          <button type="button" className="btn btn-green" onClick={() => setNotice("Fund transfers are not available in this demo.")}>Add funds</button>
          <button type="button" className="btn btn-blue" onClick={() => setNotice("Withdrawals are not available in this demo.")}>Withdraw</button>
        </div>
      </div>
      {notice && <p className="demo-notice" role="status">{notice}</p>}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">4,043.10</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">3,757.30</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">4,043.10</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening balance</p>
              <p>4,043.10</p>
            </div>
            <div className="data">
              <p>Available for trading</p>
              <p>3,736.40</p>
            </div>
            <div className="data">
              <p>Recent demo credit</p>
              <p>4,064.00</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>Commodity account</p>
            <span>Not included in this demo</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
