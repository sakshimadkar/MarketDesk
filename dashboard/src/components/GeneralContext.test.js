import React, { useContext } from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import axios from "axios";
import GeneralContext, { GeneralContextProvider } from "./GeneralContext";

jest.mock("axios");

const SellOrderLauncher = () => {
  const { openOrderWindow } = useContext(GeneralContext);

  return (
    <button type="button" onClick={() => openOrderWindow("INFY", "SELL")}>
      Open sell order
    </button>
  );
};

test("submits a simulated sell order with its selected mode", async () => {
  axios.post.mockResolvedValue({ status: 201 });

  render(
    <GeneralContextProvider>
      <SellOrderLauncher />
    </GeneralContextProvider>
  );

  fireEvent.click(screen.getByRole("button", { name: "Open sell order" }));
  expect(screen.getByRole("dialog")).toHaveTextContent("SELL ORDER");
  expect(screen.getByRole("heading", { name: "INFY" })).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Quantity"), {
    target: { value: "2" },
  });
  fireEvent.change(screen.getByLabelText("Price (₹)"), {
    target: { value: "125.5" },
  });
  expect(screen.getByLabelText("Price (₹)")).toBeValid();
  fireEvent.click(screen.getByRole("button", { name: "SELL" }));

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining("/newOrder"),
      { name: "INFY", qty: 2, price: 125.5, mode: "SELL" }
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
