type UserContextEntry = {
  id: string;
  description: string;
};

export type UserContextKeys = "private" | "business";
export type UserContext = Record<UserContextKeys, UserContextEntry>;
