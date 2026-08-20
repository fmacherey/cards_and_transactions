// global project and generic types

type UserContextEntry = {
  id: string;
  description: string;
};

export type UserContextKeys = "private" | "business";
export type UserContext = Record<UserContextKeys, UserContextEntry>;

export type Transaction = {
  id: string;
  amount: number;
  description: string;
};

export type TransactionCollection = Record<string, Transaction[]>;
