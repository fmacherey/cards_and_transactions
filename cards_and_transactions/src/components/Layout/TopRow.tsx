import type { UserContext, UserContextKeys } from "../../types";
import { Card } from "../Card";
import { VerticalCard } from "../CardLayout/VerticalCard";
import styles from "./styles.module.css";

type TopRowProps = {
  userContext: UserContext;
  currentUserContext: UserContextKeys;
  setCurrentUserContext: React.Dispatch<React.SetStateAction<UserContextKeys>>;
};

export const TopRow = ({
  userContext,
  currentUserContext,
  setCurrentUserContext,
}: TopRowProps) => {
  // TODO: maybe loop over Object.keys(userContext), double check with product philosophy
  return (
    <>
      <div className={styles.description}>
        Select private or business payments
      </div>
      <div className={styles.topRowContainer}>
        <span
          onClick={() => setCurrentUserContext("private")}
          role="button"
          aria-label="Switch to private context"
          className={styles.contextButton}
        >
          <Card isActive={currentUserContext === "private"}>
            <VerticalCard>
              <div>{userContext.private.description}</div>
              <div>{userContext.private.id}</div>
            </VerticalCard>
          </Card>
        </span>
        <span
          onClick={() => setCurrentUserContext("business")}
          role="button"
          aria-label="Switch to business context"
          className={styles.contextButton}
        >
          <Card isActive={currentUserContext === "business"}>
            <VerticalCard>
              <div>{userContext.business.description}</div>
              <div>{userContext.business.id}</div>
            </VerticalCard>
          </Card>
        </span>
      </div>
    </>
  );
};
