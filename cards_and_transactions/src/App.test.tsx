import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";
import App from "./App";
import CardResponse from "./data/cards.json";
import TransactionResponse from "./data/transactions.json";

const { mockUseSWR } = vi.hoisted(() => ({
  mockUseSWR: vi.fn(),
}));

vi.mock("swr", () => ({
  default: mockUseSWR,
}));

const defaultSession = {
  private: "lkmfkl-mlfkm-dlkfm",
  business: "elek-n3lk-4m3lk4",
};

beforeEach(() => {
  mockUseSWR.mockReset();
  mockUseSWR.mockImplementation((key: string) => {
    if (key === "user-session") {
      return { data: defaultSession };
    }

    if (key === "user-card-details") {
      return { data: CardResponse };
    }

    if (key === "user-transactions") {
      return { data: TransactionResponse };
    }

    return { data: undefined };
  });
});

describe("App", () => {
  test("renders loading state when session data is missing", () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key === "user-session") {
        return { data: undefined, isLoading: true };
      }

      if (key === "user-card-details") {
        return { data: CardResponse, isLoading: false };
      }

      if (key === "user-transactions") {
        return { data: TransactionResponse, isLoading: false };
      }

      return { data: undefined, isLoading: false };
    });

    const { container } = render(<App />);

    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("renders headline, card contexts, and private transactions by default", () => {
    const { container } = render(<App />);

    expect(screen.getByText(/Cards & Transactions/i)).toBeInTheDocument();
    expect(screen.getByText("Private Card")).toBeInTheDocument();
    expect(screen.getByText("Business Card")).toBeInTheDocument();

    expect(screen.getByText("Food")).toBeInTheDocument();
    expect(screen.getByText("Snack")).toBeInTheDocument();
    expect(screen.queryByText("Smart Phone")).not.toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("switches transactions when changing to business context", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(
      screen.getByRole("button", { name: /switch to business context/i }),
    );

    expect(screen.getByText("Smart Phone")).toBeInTheDocument();
    expect(screen.getByText("Chocolate Bar")).toBeInTheDocument();
    expect(screen.queryByText("Food")).not.toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("filters transactions when a filter is applied", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(
      screen.getByRole("button", { name: /switch to business context/i }),
    );

    expect(screen.getByText("Smart Phone")).toBeInTheDocument();
    expect(screen.getByText("Chocolate Bar")).toBeInTheDocument();

    const amountInput = screen.getByRole("textbox", {
      name: /filter by amount greater or equal/i,
    });
    await user.type(amountInput, "500");

    expect(screen.getByText("Smart Phone")).toBeInTheDocument();
    expect(screen.queryByText("Chocolate Bar")).not.toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("renders error state when API call fails", () => {
    mockUseSWR.mockImplementation((key: string) => {
      if (key === "user-session") {
        return { data: undefined, error: new Error("Session error") };
      }

      if (key === "user-card-details") {
        return { data: CardResponse };
      }

      if (key === "user-transactions") {
        return { data: TransactionResponse };
      }

      return { data: undefined };
    });

    render(<App />);

    expect(screen.getByText("Failed to load data.")).toBeInTheDocument();
  });

  test("resets filter when switching card context", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: /switch to business context/i }),
    );

    const amountInput = screen.getByRole("textbox", {
      name: /filter by amount greater or equal/i,
    });

    await user.type(amountInput, "500");

    expect(screen.getByText("Smart Phone")).toBeInTheDocument();
    expect(screen.queryByText("Chocolate Bar")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /switch to private context/i }),
    );

    expect(amountInput).toHaveValue("");
    expect(screen.getByText("Food")).toBeInTheDocument();
    expect(screen.getByText("Snack")).toBeInTheDocument();
  });
});
