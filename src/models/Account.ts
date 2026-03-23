export interface Account {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Credit';
  balance: number;
}