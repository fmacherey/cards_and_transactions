import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { BottomRow } from "./BottonRow";
import { TopRow } from "./TopRow";
import type { Transaction, UserContext } from "../../types";
import { CenterRow } from "./CenterRow";

describe("TopRow", () => {
  const userContext: UserContext = {
    private: { id: "private-id", description: "Private Card" },
    business: { id: "business-id", description: "Business Card" },
  };

  test("renders user context entries", () => {
    const setCurrentFilter = vi.fn();
    const { container } = render(
      <TopRow
        userContext={userContext}
        currentUserContext="private"
        setCurrentUserContext={vi.fn()}
        setCurrentFilter={setCurrentFilter}
      />,
    );

    expect(screen.getByText("Private Card")).toBeInTheDocument();
    expect(screen.getByText("private-id")).toBeInTheDocument();
    expect(screen.getByText("Business Card")).toBeInTheDocument();
    expect(screen.getByText("business-id")).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("calls context setter when user switches context", async () => {
    const setCurrentUserContext = vi.fn();
    const setCurrentFilter = vi.fn();
    const user = userEvent.setup();

    const { container } = render(
      <TopRow
        userContext={userContext}
        currentUserContext="private"
        setCurrentUserContext={setCurrentUserContext}
        setCurrentFilter={setCurrentFilter}
      />,
    );

    await user.click(screen.getByRole("button", { name: /business/i }));
    expect(setCurrentUserContext).toHaveBeenCalledWith("business");
    expect(setCurrentFilter).toHaveBeenCalledWith(null);
    expect(container).toMatchSnapshot();

    await user.click(screen.getByRole("button", { name: /private/i }));
    expect(setCurrentUserContext).toHaveBeenCalledWith("private");
    expect(setCurrentFilter).toHaveBeenCalledWith(null);
    expect(container).toMatchSnapshot();
  });
});

describe("BottomRow", () => {
  const transactions: Transaction[] = [
    { id: "tx-1", description: "Coffee", amount: 3.5 },
    { id: "tx-2", description: "Salary", amount: -1000 },
  ];

  test("returns nothing when transactions are empty", () => {
    const { container } = render(
      <BottomRow transactions={[]} description="Private Card transactions" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  test("renders all transactions", () => {
    const { container } = render(
      <BottomRow
        transactions={transactions}
        description="Private Card transactions"
      />,
    );

    expect(screen.getByText("Coffee")).toBeInTheDocument();
    expect(screen.getByText("3,50 €")).toBeInTheDocument();
    expect(screen.getByText("Salary")).toBeInTheDocument();
    expect(screen.getByText("-1.000,00 €")).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});

describe("CenterRow", () => {
  test("renders input field", () => {
    const currentFilter = null;
    const setCurrentFilter = vi.fn();
    const { container } = render(
      <CenterRow
        currentFilter={currentFilter}
        setCurrentFilter={setCurrentFilter}
      />,
    );
    expect(
      screen.getByPlaceholderText("Filter for amount"),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("user input triggers calls setCurrentFilter", async () => {
    const currentFilter = null;
    const setCurrentFilter = vi.fn();
    const user = userEvent.setup();

    render(
      <CenterRow
        currentFilter={currentFilter}
        setCurrentFilter={setCurrentFilter}
      />,
    );

    const inputField = screen.getByPlaceholderText("Filter for amount");
    await user.type(inputField, "123");
    expect(setCurrentFilter).toHaveBeenCalledWith(123);
  });

  test("allows typing dot and keeps it in the input", async () => {
    const currentFilter = null;
    const setCurrentFilter = vi.fn();
    const user = userEvent.setup();

    render(
      <CenterRow
        currentFilter={currentFilter}
        setCurrentFilter={setCurrentFilter}
      />,
    );

    const inputField = screen.getByPlaceholderText("Filter for amount");
    await user.type(inputField, ".");

    expect(inputField).toHaveValue(".");
    expect(setCurrentFilter).not.toHaveBeenCalled();
  });

  test("allows typing comma and keeps it in the input", async () => {
    const currentFilter = null;
    const setCurrentFilter = vi.fn();
    const user = userEvent.setup();

    render(
      <CenterRow
        currentFilter={currentFilter}
        setCurrentFilter={setCurrentFilter}
      />,
    );

    const inputField = screen.getByPlaceholderText("Filter for amount");
    await user.type(inputField, ",");

    expect(inputField).toHaveValue(",");
    expect(setCurrentFilter).not.toHaveBeenCalled();
  });

  test("syncs input value when currentFilter is reset from parent", () => {
    const setCurrentFilter = vi.fn();
    const { rerender } = render(
      <CenterRow currentFilter={12.5} setCurrentFilter={setCurrentFilter} />,
    );

    const inputField = screen.getByPlaceholderText("Filter for amount");
    expect(inputField).toHaveValue("12.5");

    rerender(
      <CenterRow currentFilter={null} setCurrentFilter={setCurrentFilter} />,
    );

    expect(inputField).toHaveValue("");
  });
});
