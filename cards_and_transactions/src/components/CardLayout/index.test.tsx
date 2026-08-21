import { render, screen } from "@testing-library/react";
import { HorizontalCard } from "./HorizontalCard";
import { VerticalCard } from "./VerticalCard";
import styles from "./styles.module.css";

describe("CardLayout", () => {
  test("renders VerticalCard children", () => {
    const { container } = render(
      <VerticalCard>
        <div>Vertical content</div>
      </VerticalCard>,
    );

    expect(screen.getByText("Vertical content")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass(styles.verticalCart);
    expect(container).toMatchSnapshot();
  });

  test("renders HorizontalCard with base layout class", () => {
    const { container } = render(
      <HorizontalCard>
        <div>Horizontal content</div>
      </HorizontalCard>,
    );

    expect(screen.getByText("Horizontal content")).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass(styles.horizontalCart);
    expect(container.firstElementChild).not.toHaveClass(styles.spaceBetween);
    expect(container).toMatchSnapshot();
  });

  test("applies space-between class when requested", () => {
    const { container } = render(
      <HorizontalCard layout="space-between">
        <div>Spread content</div>
      </HorizontalCard>,
    );

    expect(container.firstElementChild).toHaveClass(styles.horizontalCart);
    expect(container.firstElementChild).toHaveClass(styles.spaceBetween);
    expect(container).toMatchSnapshot();
  });
});
