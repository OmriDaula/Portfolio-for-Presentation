import Dexie from 'dexie';
import type { Table } from 'dexie';
import type { Transaction, Category } from '../types';

export class PersonalBudgetDB extends Dexie {
    transactions!: Table<Transaction, number>;
    categories!: Table<Category, number>;

    constructor() {
        super('PersonalBudgetDB');
        this.version(1).stores({
            transactions: '++id, type, categoryId, date', // Indexes for fast querying
            categories: '++id, name, type'
        });
    }
}

export const db = new PersonalBudgetDB();

export const INITIAL_CATEGORIES: Omit<Category, 'id'>[] = [
    { name: 'Salary', type: 'income' },
    { name: 'Freelance', type: 'income' },
    { name: 'Investment', type: 'income' },
    { name: 'Other Income', type: 'income' },
    { name: 'Food', type: 'expense' },
    { name: 'Transportation', type: 'expense' },
    { name: 'Housing', type: 'expense' },
    { name: 'Entertainment', type: 'expense' },
    { name: 'Shopping', type: 'expense' },
    { name: 'Other Expense', type: 'expense' }
];

// Initialize default categories if none exist
db.on('populate', async () => {
    await db.categories.bulkAdd(INITIAL_CATEGORIES);
});
