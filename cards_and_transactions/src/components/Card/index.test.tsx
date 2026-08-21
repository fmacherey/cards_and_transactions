import { render, screen } from "@testing-library/react";
import { Card } from "./index";
import styles from "./styles.module.css";

describe("Card", () => {
  test("renders children content", () => {
    const { container } = render(
      <Card>
        <span>Card child</span>
      </Card>,
    );

    expect(screen.getByText("Card child")).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  test("adds active styles when isActive is true", () => {
    const { container, rerender } = render(
      <Card>
        <span>Base card</span>
      </Card>,
    );

    expect(container.firstElementChild).toHaveClass(styles.container);
    expect(container.firstElementChild).not.toHaveClass(styles.containerActive);
    expect(container).toMatchSnapshot();

    rerender(
      <Card isActive>
        <span>Active card</span>
      </Card>,
    );

    expect(container.firstElementChild).toHaveClass(styles.container);
    expect(container.firstElementChild).toHaveClass(styles.containerActive);
    expect(container).toMatchSnapshot();
  });
});
