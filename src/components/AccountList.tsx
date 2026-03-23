import type { Account } from "../models/Account";

interface AccountListProps {
  accounts: Account[];
  selectedAccountId?: string;
  onSelect: (accountId: string) => void;
}

export default function AccountList({
  accounts,
  selectedAccountId,
  onSelect,
}: AccountListProps) {
  return (
    <div className="accountList">
      {accounts.map((account) => (
        <div
          key={account.id}
          className={`account ${account.id === selectedAccountId ? "selected" : ""}`}
        >
          <button onClick={() => onSelect(account.id)}>
            {account.name} — ${account.balance.toFixed(2)}
          </button>
        </div>
      ))}
    </div>
  );
}
