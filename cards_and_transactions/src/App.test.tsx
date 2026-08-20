import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "./App";
import CardResponse from "./data/cards.json";

vi.mock("swr", () => ({
  default: (key: string) => {
    if (key === "user-session") {
      return {
        data: {
          private: "lkmfkl-mlfkm-dlkfm",
          business: "elek-n3lk-4m3lk4",
        },
      };
    }

    if (key === "user-card-details") {
      return {
        data: CardResponse,
      };
    }

    return { data: undefined };
  },
}));

test("should render the headline", () => {
  render(<App />);
  const headline = screen.getByText(/Cards & Transactions/i);
  expect(headline).toBeInTheDocument();
});
