import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { BottomRow } from "./BottonRow";
import { TopRow } from "./TopRow";
import type { Transaction, UserContext } from "../../types";

describe("TopRow", () => {
  const userContext: UserContext = {
    private: { id: "private-id", description: "Private Card" },
    business: { id: "business-id", description: "Business Card" },
  };

  test("renders user context entries", () => {
    const { container } = render(
      <TopRow
        userContext={userContext}
        currentUserContext="private"
        setCurrentUserContext={vi.fn()}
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
    const user = userEvent.setup();

    const { container } = render(
      <TopRow
        userContext={userContext}
        currentUserContext="private"
        setCurrentUserContext={setCurrentUserContext}
      />,
    );

    await user.click(screen.getByRole("button", { name: /business/i }));
    expect(setCurrentUserContext).toHaveBeenCalledWith("business");
    expect(container).toMatchSnapshot();

    await user.click(screen.getByRole("button", { name: /private/i }));
    expect(setCurrentUserContext).toHaveBeenCalledWith("private");
    expect(container).toMatchSnapshot();
  });
});

describe("BottomRow", () => {
  const transactions: Transaction[] = [
    { id: "tx-1", description: "Coffee", amount: 3.5 },
    { id: "tx-2", description: "Salary", amount: -1000 },
  ];

  test("returns nothing when transactions are empty", () => {
    const { container } = render(<BottomRow transactions={[]} />);
    expect(container.firstChild).toBeNull();
  });

  test("renders all transactions", () => {
    const { container } = render(<BottomRow transactions={transactions} />);

    expect(screen.getByText("Coffee")).toBeInTheDocument();
    expect(screen.getByText("3,50 €")).toBeInTheDocument();
    expect(screen.getByText("Salary")).toBeInTheDocument();
    expect(screen.getByText("-1.000,00 €")).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
