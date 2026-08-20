import type { Transaction } from "../../types";
import { Card } from "../Card";
import { HorizontalCard } from "../CardLayout/HorizontalCard";
import { FormatCurrency } from "../FormatCurrency";
import styles from "./styles.module.css";

type BottomRowProps = {
  transactions: Transaction[];
};

export const BottomRow = ({ transactions }: BottomRowProps) => {
  if (!transactions || transactions.length === 0) {
    return null;
  }

  return (
    <div className={styles.bottomRowContainer}>
      {transactions.map((transation) => (
        <Card key={transation.id} data-id={transation.id}>
          <HorizontalCard layout="space-between">
            <div>{transation.description}</div>
            <FormatCurrency
              value={transation.amount}
              // retrieve (locale, currency, highlighting preference) from user-session/settings
              locale="de-DE"
              currency="EUR"
              highlightRefunds
            />
          </HorizontalCard>
        </Card>
      ))}
    </div>
  );
};
