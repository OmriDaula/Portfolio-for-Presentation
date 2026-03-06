import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/db';
import { Trash2, TrendingDown, TrendingUp, Filter } from 'lucide-react';
import type { TransactionType } from '../types';

export function TransactionList() {
    const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');

    const transactions = useLiveQuery(
        () => db.transactions.orderBy('date').reverse().toArray(),
        []
    ) || [];

    const categories = useLiveQuery(() => db.categories.toArray()) || [];

    const getCategoryName = (id: number) => {
        return categories.find(c => c.id === id)?.name || 'Unknown';
    };

    const filteredTransactions = transactions.filter(t =>
        filterType === 'all' ? true : t.type === filterType
    );

    const handleDelete = async (id?: number) => {
        if (!id) return;
        if (confirm('Are you sure you want to delete this transaction?')) {
            await db.transactions.delete(id);
        }
    };

    return (
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Recent Transactions</h2>
                <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4 text-text-secondary" />
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value as TransactionType | 'all')}
                        className="text-sm bg-background border border-border rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-balance outline-none"
                    >
                        <option value="all">All</option>
                        <option value="income">Income</option>
                        <option value="expense">Expenses</option>
                    </select>
                </div>
            </div>

            <div className="space-y-4">
                {filteredTransactions.length === 0 ? (
                    <div className="text-center py-8 text-text-secondary">
                        No transactions found.
                    </div>
                ) : (
                    filteredTransactions.map((transaction) => (
                        <div
                            key={transaction.id}
                            className="flex items-center justify-between p-4 bg-background rounded-xl border border-border hover:shadow-sm transition-shadow group"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'bg-income/10' : 'bg-expense/10'
                                    }`}>
                                    {transaction.type === 'income'
                                        ? <TrendingUp className="h-5 w-5 text-income" />
                                        : <TrendingDown className="h-5 w-5 text-expense" />
                                    }
                                </div>
                                <div>
                                    <h4 className="font-medium text-text-primary">{transaction.title}</h4>
                                    <p className="text-sm text-text-secondary flex gap-2">
                                        <span>{getCategoryName(transaction.categoryId)}</span>
                                        <span>•</span>
                                        <span>{new Date(transaction.date).toLocaleDateString()}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={`font-semibold ${transaction.type === 'income' ? 'text-income' : 'text-expense'
                                    }`}>
                                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                                </span>
                                <button
                                    onClick={() => handleDelete(transaction.id)}
                                    className="p-2 text-text-secondary hover:text-expense hover:bg-expense/5 rounded-lg opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                                    aria-label="Delete transaction"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
