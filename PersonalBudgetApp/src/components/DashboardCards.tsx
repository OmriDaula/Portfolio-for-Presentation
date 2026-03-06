import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/db';

export function DashboardCards() {
    const transactions = useLiveQuery(() => db.transactions.toArray()) || [];

    const totalIncome = transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Balance Card */}
            <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border flex items-center justify-between">
                <div>
                    <p className="text-text-secondary text-sm font-medium mb-1">Total Balance</p>
                    <h3 className="text-3xl font-bold text-text-primary">
                        ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-balance/10 flex items-center justify-center">
                    <Wallet className="h-6 w-6 text-balance" />
                </div>
            </div>

            {/* Income Card */}
            <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border flex items-center justify-between">
                <div>
                    <p className="text-text-secondary text-sm font-medium mb-1">Total Income</p>
                    <h3 className="text-3xl font-bold text-income">
                        ${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-income/10 flex items-center justify-center">
                    <ArrowUpCircle className="h-6 w-6 text-income" />
                </div>
            </div>

            {/* Expenses Card */}
            <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border flex items-center justify-between">
                <div>
                    <p className="text-text-secondary text-sm font-medium mb-1">Total Expenses</p>
                    <h3 className="text-3xl font-bold text-expense">
                        ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-expense/10 flex items-center justify-center">
                    <ArrowDownCircle className="h-6 w-6 text-expense" />
                </div>
            </div>
        </div>
    );
}
