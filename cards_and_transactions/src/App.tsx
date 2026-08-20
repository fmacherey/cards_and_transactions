import "./App.css";
import { TopRow } from "./components/Layout/TopRow";
import useSWR from "swr";
import CardResponse from "./data/cards.json";
import type { UserContextKeys } from "./types";
import { useState } from "react";

function App() {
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

  console.log("userContext", userSession, userCardDetails, userContext);

  return (
    <main className="App">
      <h1>Cards & Transactions</h1>

      <TopRow
        userContext={userContext}
        currentUserContext={currentUserContext}
        setCurrentUserContext={setCurrentUserContext}
      />
    </main>
  );
}

export default App;
