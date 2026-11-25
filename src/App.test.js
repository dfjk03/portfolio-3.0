import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/Particle", () => () => null);
beforeAll(() => { window.scrollTo = jest.fn(); });

test("ouvre les projets depuis leur adresse et conserve les onze réalisations", () => {
  window.location.hash = "#/project";
  render(<App />);
  expect(screen.getByRole("heading", { name: /mes projets/i })).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: /découvrir le projet/i })).toHaveLength(11);
});
