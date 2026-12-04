import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState("");
  const [orderError, setOrderError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { closeOrderWindow } = useContext(GeneralContext);

  const handleOrderSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setOrderError("");
    try {
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/newOrder`, {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode,
      });
      closeOrderWindow();
    } catch (requestError) {
      setOrderError(`Could not place ${mode.toLowerCase()} order: ${requestError.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeOrderWindow();
  };

  return (
    <div className="order-window-backdrop" onMouseDown={handleCancelClick}>
      <section
        className="order-window"
        id="buy-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-window-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="order-window__header">
          <div>
            <p>{mode} ORDER · DEMO</p>
            <h2 id="order-window-title">{uid}</h2>
          </div>
          <button type="button" className="order-window__close" onClick={handleCancelClick} aria-label="Close order window">×</button>
        </header>
        <form onSubmit={handleOrderSubmit}>
          <div className="order-window__fields">
            <label>
              Quantity
              <input
                type="number"
                name="qty"
                min="1"
                step="1"
                onChange={(event) => setStockQuantity(event.target.value)}
                value={stockQuantity}
                required
              />
            </label>
            <label>
              Price (₹)
              <input
                type="number"
                name="price"
                min="0.05"
                step="0.05"
                onChange={(event) => setStockPrice(event.target.value)}
                value={stockPrice}
                required
              />
            </label>
          </div>
          <p className="order-window__note">Simulated order only. No real trade will be placed.</p>
          {orderError && <p className="request-error" role="alert">{orderError}</p>}
          <div className="order-window__actions">
            <button type="button" className="btn btn-grey" onClick={handleCancelClick}>Cancel</button>
            <button className={`btn ${mode === "BUY" ? "btn-blue" : "btn-sell"}`} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : mode}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default BuyActionWindow;
