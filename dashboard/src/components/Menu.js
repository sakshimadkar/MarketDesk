import React from "react";
import { NavLink } from "react-router-dom";

const Menu = () => {
  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const navClass = ({ isActive }) =>
    isActive ? activeMenuClass : menuClass;

  return (
    <div className="menu-container">
      <div className="dashboard-brand">
        <span className="dashboard-brand__mark">M</span>
        <span className="dashboard-brand__name">MarketDesk</span>
        <span className="demo-label">DEMO</span>
      </div>
      <div className="menus">
        <ul>
          <li>
            <NavLink
              style={{ textDecoration: "none" }}
              to="/"
              end
            >
              {({ isActive }) => (
                <p className={navClass({ isActive })}>Dashboard</p>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to="/orders">
              {({ isActive }) => <p className={navClass({ isActive })}>Orders</p>}
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to="/holdings">
              {({ isActive }) => <p className={navClass({ isActive })}>Holdings</p>}
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to="/positions">
              {({ isActive }) => <p className={navClass({ isActive })}>Positions</p>}
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to="/funds">
              {({ isActive }) => <p className={navClass({ isActive })}>Funds</p>}
            </NavLink>
          </li>
          <li>
            <NavLink style={{ textDecoration: "none" }} to="/apps">
              {({ isActive }) => <p className={navClass({ isActive })}>Apps</p>}
            </NavLink>
          </li>
        </ul>
        <hr />
        <div className="profile">
          <div className="avatar">MD</div>
          <p className="username">Demo account</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
