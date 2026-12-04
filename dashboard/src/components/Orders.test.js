import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import axios from "axios";
import { MemoryRouter } from "react-router-dom";
import Orders from "./Orders";

jest.mock("axios");

test("renders orders with a missing price without crashing", async () => {
  axios.get.mockResolvedValue({
    data: [{ name: "ONGC", qty: 123, price: null, mode: "BUY" }],
  });

  render(
    <MemoryRouter>
      <Orders />
    </MemoryRouter>
  );

  expect(await screen.findByText("Orders (1)")).toBeInTheDocument();
  expect(screen.getByText("N/A")).toBeInTheDocument();
});

test("shows an API error with a retry option", async () => {
  axios.get.mockRejectedValue(new Error("Network Error"));

  render(
    <MemoryRouter>
      <Orders />
    </MemoryRouter>
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Could not load orders: Network Error"
  );
  expect(screen.getByRole("heading", { name: "Orders" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Try again" })).toBeInTheDocument();
});
