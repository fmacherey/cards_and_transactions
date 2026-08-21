import "./App.css";
import { TopRow } from "./components/Layout/TopRow";
import useSWR from "swr";
import CardResponse from "./data/cards.json";
import TransactionResponse from "./data/transactions.json";
import type {
  Transaction,
  TransactionCollection,
  UserContextKeys,
} from "./types";
import { useState } from "react";
import { BottomRow } from "./components/Layout/BottonRow";
import { CenterRow } from "./components/Layout/CenterRow";

function App() {
  const [currentFilter, setCurrentFilter] = useState<number | null>(null);
  const [currentUserContext, setCurrentUserContext] =
    useState<UserContextKeys>("private");
  const { data: userSession } = useSWR("user-session", () => {
    // TODO: this is normally handled by login and session management, to retrieve session information.
    return {
      private: "lkmfkl-mlfkm-dlkfm",
      business: "elek-n3lk-4m3lk4",
    };
  });
  const { data: userCardDetails } = useSWR(
    "user-card-details",
    // TODO: add fetching logic from real server here
    () => CardResponse,
  );
  const { data: transactionsDetails } = useSWR(
    "user-transactions",
    // TODO: add fetching logic from real server here
    // us `as cast` as json keys are always strings, but we are using well defined enum keys
    () => TransactionResponse as TransactionCollection,
  );

  if (!userSession || !userCardDetails) {
    return <div>Loading...</div>;
  }

  const userContext = {
    private: {
      id: userSession.private,
      description:
        userCardDetails.find((entry) => entry.id === userSession.private)
          ?.description || "",
    },
    business: {
      id: userSession.business,
      description:
        userCardDetails.find((entry) => entry.id === userSession.business)
          ?.description || "",
    },
  };

  const transactions: Transaction[] =
    transactionsDetails == undefined
      ? []
      : transactionsDetails[userSession[currentUserContext]] || [];

  console.log("userContext", { userContext, transactions, currentFilter });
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
      <BottomRow transactions={filteredTransactions} />
    </main>
  );
}

export default App;
