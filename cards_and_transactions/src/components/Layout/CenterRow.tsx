import { useEffect, useState } from "react";
import styles from "./styles.module.css";

type CenterRowProps = {
  currentFilter: number | null;
  setCurrentFilter: React.Dispatch<React.SetStateAction<number | null>>;
};

export const CenterRow = ({
  currentFilter,
  setCurrentFilter,
}: CenterRowProps) => {
  const [inputValue, setInputValue] = useState(
    currentFilter === null ? "" : String(currentFilter),
  );

  useEffect(() => {
    // sync state when currentFilter is updated from parent (e.g. when switching user context)
    setInputValue(currentFilter === null ? "" : String(currentFilter));
  }, [currentFilter]);

  return (
    <div className={styles.centerRowContainer}>
      <label className={styles.amountLabel} htmlFor="amountInput">
        Filter by amount greater or equal:
      </label>
      <input
        id="amountInput"
        name="amountInput"
        className={styles.amountInput}
        type="text"
        placeholder="Filter for amount"
        value={inputValue}
        onChange={(e) => {
          const value = e.target.value;
          setInputValue(value);

          if (value === "") {
            setCurrentFilter(null);
          } else {
            const normalizedValue = value.replace(/,/g, ".");
            const parsedValue = parseFloat(normalizedValue);

            if (!isNaN(parsedValue)) {
              setCurrentFilter(parsedValue);
            }
          }
        }}
      />
    </div>
  );
};
