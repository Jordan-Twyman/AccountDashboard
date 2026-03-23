import type { Transaction } from "../models/Transaction";

interface TransactionListProps {
  transactions: Transaction[];
}

export default function TransactionList({
  transactions,
}: TransactionListProps) {
  return (
    <ul>
      {transactions.map((tx) => (
        <li key={tx.id}>
          {tx.date} — {tx.description} {tx.type === 'credit' ? `$${tx.amount}` : `-$${tx.amount}`}
        </li>
      ))}
    </ul>
  );
}
