import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const navigate = useNavigate();
  const [allOrders, setAllOrders] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadOrders = () => {
    setError("");
    setIsLoading(true);
    axios
      .get(`${process.env.REACT_APP_BACKEND_URL}/allOrders`)
      .then((res) => {
        if (!Array.isArray(res.data)) {
          throw new Error("Unexpected response from server.");
        }
        setAllOrders(res.data);
      })
      .catch((requestError) => {
        setError(`Could not load orders: ${requestError.message}`);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="orders">
      <div className="page-title-row">
        <div>
          <h1 className="title">
            Orders{!isLoading && !error ? ` (${allOrders.length})` : ""}
          </h1>
          <p>Simulated activity for this demo account.</p>
        </div>
        <span className="demo-label">DEMO DATA</span>
      </div>
      {isLoading ? (
        <p className="loading-state" role="status">Loading orders...</p>
      ) : error ? (
        <div className="request-error" role="alert">
          <p>{error}</p>
          <button className="btn" onClick={loadOrders}>Try again</button>
        </div>
      ) : allOrders.length === 0 ? (
        <div className="no-orders">
          <p>No demo orders yet.</p>
          <button className="btn" onClick={() => navigate("/")}>Browse watchlist</button>
        </div>
      ) : (
        <div className="order-table">
          <table>
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Price</th>
                <th>Mode</th>
              </tr>
            </thead>
            <tbody>
              {allOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.name}</td>
                  <td>{order.qty}</td>
                  <td>
                    {Number.isFinite(order.price) ? order.price.toFixed(2) : "N/A"}
                  </td>
                  <td>{order.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
