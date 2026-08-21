import type { UserContext, UserContextKeys } from "../../types";
import { Card } from "../Card";
import { VerticalCard } from "../CardLayout/VerticalCard";
import { FormatCurrency } from "../FormatCurrency";
import styles from "./styles.module.css";

type TopRowProps = {
  userContext: UserContext;
  currentUserContext: UserContextKeys;
  setCurrentUserContext: React.Dispatch<React.SetStateAction<UserContextKeys>>;
  setCurrentFilter: React.Dispatch<React.SetStateAction<number | null>>;
};

export const TopRow = ({
  userContext,
  currentUserContext,
  setCurrentUserContext,
  setCurrentFilter,
}: TopRowProps) => {
  // TODO: maybe loop over Object.keys(userContext), double check with product philosophy
  return (
    <>
      <div className={styles.description}>
        Select private or business payments
      </div>
      <div className={styles.topRowContainer}>
        <span
          onClick={() => {
            setCurrentUserContext("private");
            setCurrentFilter(null);
          }}
          role="button"
          aria-label="Switch to private context"
          className={styles.contextButton}
        >
          <Card isActive={currentUserContext === "private"}>
            <VerticalCard>
              <div>{userContext.private.description}</div>
              <div>{userContext.private.id}</div>
              {userContext.private.balance !== undefined ? (
                <div className={styles.balanceContainer}>
                  Current Balance:
                  <FormatCurrency
                    value={userContext.private.balance}
                    locale="de-DE"
                    currency="EUR"
                  />
                </div>
              ) : null}
            </VerticalCard>
          </Card>
        </span>
        <span
          onClick={() => {
            setCurrentUserContext("business");
            setCurrentFilter(null);
          }}
          role="button"
          aria-label="Switch to business context"
          className={styles.contextButton}
        >
          <Card isActive={currentUserContext === "business"}>
            <VerticalCard>
              <div>{userContext.business.description}</div>
              <div>{userContext.business.id}</div>
              {userContext.business.balance !== undefined ? (
                <div className={styles.balanceContainer}>
                  Current Balance:
                  <FormatCurrency
                    value={userContext.business.balance}
                    locale="de-DE"
                    currency="EUR"
                  />
                </div>
              ) : null}
            </VerticalCard>
          </Card>
        </span>
      </div>
    </>
  );
};
