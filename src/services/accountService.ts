import type { Account } from "../models/Account";

const mockAccounts: Account[] = [
  {
    id: "1",
    name: "Primary Checking",
    type: "Checking",
    balance: 2450.32,
  },
  {
    id: "2",
    name: "Savings",
    type: "Savings",
    balance: 10234.88,
  },
];

export function getAccounts(): Promise<Account[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockAccounts);
    }, 800);
  });
}


