import { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { db } from '../database/db';
import { useLiveQuery } from 'dexie-react-hooks';
import type { TransactionType } from '../types';

export function TransactionForm() {
    const [type, setType] = useState<TransactionType>('expense');
    const [amount, setAmount] = useState('');
    const [title, setTitle] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const categories = useLiveQuery(() => db.categories.where('type').equals(type).toArray(), [type]) || [];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !title || !categoryId || !date) return;

        if (Number(amount) <= 0) {
            alert('Amount must be positive');
            return;
        }

        try {
            await db.transactions.add({
                title,
                amount: Number(amount),
                type,
                categoryId: Number(categoryId),
                date,
            });

            setAmount('');
            setTitle('');
            setCategoryId('');
        } catch (error) {
            console.error('Failed to add transaction:', error);
        }
    };

    return (
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-balance" />
                Add Transaction
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Type Toggle */}
                <div className="flex p-1 bg-background rounded-lg">
                    <button
                        type="button"
                        onClick={() => {
                            setType('expense');
                            setCategoryId('');
                        }}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'expense'
                            ? 'bg-surface text-expense shadow-sm border border-border'
                            : 'text-text-secondary hover:text-text-primary'
                            }`}
                    >
                        Expense
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setType('income');
                            setCategoryId('');
                        }}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'income'
                            ? 'bg-surface text-income shadow-sm border border-border'
                            : 'text-text-secondary hover:text-text-primary'
                            }`}
                    >
                        Income
                    </button>
                </div>

                {/* Amount & Date */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">$</span>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full pl-8 pr-4 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-balance outline-none transition-all"
                                placeholder="0.00"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Date</label>
                        <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-balance outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-balance outline-none transition-all"
                        placeholder="What was this for?"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">Category</label>
                    <select
                        required
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-balance outline-none transition-all"
                    >
                        <option value="" disabled>Select a category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full py-3 mt-4 bg-balance hover:bg-balance/90 text-white font-medium rounded-lg transition-colors"
                >
                    Add {type === 'income' ? 'Income' : 'Expense'}
                </button>
            </form>
        </div>
    );
}
