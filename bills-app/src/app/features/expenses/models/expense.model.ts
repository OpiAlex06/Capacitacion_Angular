export interface Expense {
  id: string;
  description: string;
  price: number;
  date: string; // ISO string for simplicity
  category: string;
}