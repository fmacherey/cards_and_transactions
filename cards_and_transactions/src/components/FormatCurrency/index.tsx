import { cn } from "../../helpers/cn";
import styles from "./styles.module.css";

type FormatCurrencyProps = {
  value: number;
  // add more currency and locales as needed
  locale: "de-DE";
  currency: "EUR";
  highlightRefunds?: boolean;
};

export const FormatCurrency = ({
  value,
  locale,
  currency,
  highlightRefunds = false,
}: FormatCurrencyProps) => {
  const formattedValue = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(value);
  const isHighlighted = highlightRefunds && value < 0;

  return (
    <span className={cn(isHighlighted && styles.highlightFont)}>
      {formattedValue}
    </span>
  );
};
