import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Configurator, ProductQuiz } from "./components/Projects/ProductTools";

test("choisit une composition avec méridienne", () => {
  render(<Configurator />);
  const option = screen.getByRole("button", { name: "3 places + méridienne" });
  fireEvent.click(option);
  expect(option).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("img")).toHaveAttribute("src", "./media/unity-trio-meridienne.webp");
});

test("explique le choix du recruteur", () => {
  render(<ProductQuiz />);
  fireEvent.click(screen.getByRole("button", { name: "Coffre de rangement" }));
  expect(screen.getByText(/volume utile/)).toBeInTheDocument();
});
