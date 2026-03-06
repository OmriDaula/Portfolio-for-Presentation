export type TransactionType = 'income' | 'expense';

export interface Category {
    id?: number;
    name: string;
    type: TransactionType;
}

export interface Transaction {
    id?: number;
    title: string;
    amount: number;
    type: TransactionType;
    categoryId: number;
    date: string; // ISO String (YYYY-MM-DD)
}

export interface BudgetSummary {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
}
