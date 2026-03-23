import { useEffect, useState } from "react";
import type { Account } from "../models/Account";
import { getAccounts } from "../services/accountService";
import type { Transaction } from "../models/Transaction";
import { getTransactions } from "../services/transactionService";
import AccountList from "./AccountList";
import TransactionList from "./TransactionList";

export default function Dashboard() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAccountId, setSelectedAccountId] = useState<
    string | undefined
  >(undefined);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [minAmount, setMinAmount] = useState<string>("");
  const [maxAmount, setMaxAmount] = useState<string>("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const filteredTransactions = transactions.filter((tx) => {
    if (minAmount && tx.amount < Number(minAmount)) return false;
    if (maxAmount && tx.amount > Number(maxAmount)) return false;
    return true;
  });

  useEffect(() => {
    async function loadAccounts() {
      try {
        const data = await getAccounts();
        setAccounts(data);
      } catch {
        setError("Failed to load accounts");
      } finally {
        setLoading(false);
      }
    }

    loadAccounts();
  }, []);

  useEffect(() => {
    if (!selectedAccountId || !validateFilters()) return;

    async function loadTransactions() {
      const data = await getTransactions(selectedAccountId);
      setTransactions(data);
    }

    loadTransactions();
  }, [selectedAccountId, minAmount, maxAmount]);

  function validateFilters() {
    if (minAmount && maxAmount && Number(minAmount) > Number(maxAmount)) {
      setValidationError("Minimum amount cannot exceed maximum amount");
      return false;
    }
    setValidationError(null);
    return true;
  }

  if (loading) {
    return <p>Loading accounts…</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div id='accountDashboard'>
      <h2>Accounts</h2>
      <AccountList
        accounts={accounts}
        selectedAccountId={selectedAccountId}
        onSelect={setSelectedAccountId}
      />
      {selectedAccountId && (
        <>
          <h3>Transactions</h3>
          <div>
            <input
              type="number"
              placeholder="Min amount"
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
            />

            <input
              type="number"
              placeholder="Max amount"
              value={maxAmount}
              onChange={(e) => setMaxAmount(e.target.value)}
            />
          </div>
          <TransactionList transactions={filteredTransactions} />{" "}
        </>
      )}
    </div>
  );
}
