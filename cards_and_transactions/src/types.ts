// global project and generic types

type UserContextEntry = {
  id: string;
  description: string;
  balance?: number; // optional balance property for user context entries
};

export type UserContextKeys = "private" | "business";
export type UserContext = Record<UserContextKeys, UserContextEntry>;

export type Transaction = {
  id: string;
  amount: number;
  description: string;
};

export type TransactionCollection = Record<string, Transaction[]>;
