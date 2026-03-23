import type { Transaction } from "../models/Transaction";

const mockTransactions: Transaction[] = [
  {
    id: "t1",
    accountId: "1",
    amount: 54.23,
    type: "debit",
    date: "2025-02-01",
    description: "Grocery Store",
  },
  {
    id: "t2",
    accountId: "1",
    amount: 120.0,
    type: "debit",
    date: "2025-02-03",
    description: "Utility Bill",
  },
  {
    id: "t3",
    accountId: "2",
    amount: 250.0,
    type: "debit",
    date: "2025-02-04",
    description: "Interest Payment",
  },
];

export function getTransactions(accountId?: string): Promise<Transaction[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (accountId) {
        resolve(mockTransactions.filter((t) => t.accountId === accountId));
      } else {
        resolve(mockTransactions);
      }
    }, 800);
  });
}
