import useSWR from "swr";
import CardResponse from "../data/cards.json";
import TransactionResponse from "../data/transactions.json";
import type { TransactionCollection } from "../types";

export const useUserSession = () => {
  return useSWR("user-session", () => {
    // TODO: this is normally handled by login and session management, to retrieve session information.
    return {
      private: "lkmfkl-mlfkm-dlkfm",
      business: "elek-n3lk-4m3lk4",
    };
  });
};

export const useUserCardDetails = () => {
  return useSWR(
    "user-card-details",
    // TODO: add fetching logic from real server here
    () => CardResponse,
  );
};

export const useTransactionDetails = () => {
  return useSWR(
    "user-transactions",
    // TODO: add fetching logic from real server here
    // us `as cast` as json keys are always strings, but we are using well defined enum keys
    () => TransactionResponse as TransactionCollection,
  );
};
