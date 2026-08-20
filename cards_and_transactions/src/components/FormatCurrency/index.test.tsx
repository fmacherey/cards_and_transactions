import { render, screen } from "@testing-library/react";
import { FormatCurrency } from "./index";
import styles from "./styles.module.css";

describe("FormatCurrency", () => {
  test("formats positive amount as de-DE EUR", () => {
    render(<FormatCurrency value={123.88} locale="de-DE" currency="EUR" />);

    expect(screen.getByText("123,88 €")).toBeInTheDocument();
  });

  test("formats negative amount as de-DE EUR", () => {
    render(<FormatCurrency value={-1000} locale="de-DE" currency="EUR" />);

    expect(screen.getByText("-1.000,00 €")).toBeInTheDocument();
  });

  test("does not highlight negative value by default", () => {
    render(<FormatCurrency value={-20} locale="de-DE" currency="EUR" />);

    expect(screen.getByText("-20,00 €")).not.toHaveClass(styles.highlightFont);
  });

  test("highlights refund values when highlightRefunds is enabled", () => {
    render(
      <FormatCurrency
        value={-20}
        locale="de-DE"
        currency="EUR"
        highlightRefunds
      />,
    );

    expect(screen.getByText("-20,00 €")).toHaveClass(styles.highlightFont);
  });
});
