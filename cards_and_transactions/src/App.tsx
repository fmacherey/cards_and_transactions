import "./App.css";
import { TopRow } from "./components/Layout/TopRow";
import type { Transaction, UserContext, UserContextKeys } from "./types";
import { useState } from "react";
import { BottomRow } from "./components/Layout/BottonRow";
import { CenterRow } from "./components/Layout/CenterRow";
import {
  useTransactionDetails,
  useUserCardDetails,
  useUserSession,
} from "./api";

function App() {
  const [currentFilter, setCurrentFilter] = useState<number | null>(null);
  const [currentUserContext, setCurrentUserContext] =
    useState<UserContextKeys>("private");
  const {
    data: userSession,
    isLoading: userSessionLoading,
    error: userSessionError,
  } = useUserSession();
  const {
    data: userCardDetails,
    isLoading: userCardDetailsLoading,
    error: userCardDetailsError,
  } = useUserCardDetails();
  const { data: transactionDetails, error: transactionDetailsError } =
    useTransactionDetails();

  if (userSessionError || userCardDetailsError || transactionDetailsError) {
    return <div>Failed to load data.</div>;
  }

  if (
    userSessionLoading ||
    userCardDetailsLoading ||
    !userSession ||
    !userCardDetails
  ) {
    return <div>Loading...</div>;
  }

  // type annotation is implicit, but add for clarity here
  const userContext: UserContext = {
    private: {
      id: userSession.private,
      description:
        userCardDetails.find((entry) => entry.id === userSession.private)
          ?.description || "",
      balance: transactionDetails?.[userSession.private]?.reduce(
        (acc, transaction) => acc + transaction.amount,
        0,
      ),
    },
    business: {
      id: userSession.business,
      description:
        userCardDetails.find((entry) => entry.id === userSession.business)
          ?.description || "",
      balance: transactionDetails?.[userSession.business]?.reduce(
        (acc, transaction) => acc + transaction.amount,
        0,
      ),
    },
  };

  const transactions: Transaction[] =
    transactionDetails == undefined
      ? []
      : transactionDetails[userSession[currentUserContext]] || [];

  let filteredTransactions = transactions;
  if (currentFilter !== null) {
    filteredTransactions = transactions.filter(
      (transaction) => transaction.amount >= currentFilter,
    );
  }

  return (
    <main className="App">
      <h1>Cards & Transactions</h1>
      <TopRow
        userContext={userContext}
        currentUserContext={currentUserContext}
        setCurrentUserContext={setCurrentUserContext}
        setCurrentFilter={setCurrentFilter}
      />
      <CenterRow
        currentFilter={currentFilter}
        setCurrentFilter={setCurrentFilter}
      />
      <BottomRow
        transactions={filteredTransactions}
        description={`${userContext[currentUserContext].description} transactions`}
      />
    </main>
  );
}

export default App;
