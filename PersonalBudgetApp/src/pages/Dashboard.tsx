import { DashboardCards } from '../components/DashboardCards';
import { TransactionForm } from '../components/TransactionForm';
import { TransactionList } from '../components/TransactionList';
import { ExpensePieChart } from '../charts/ExpensePieChart';
import { IncomeExpenseBarChart } from '../charts/IncomeExpenseBarChart';
import { Wallet } from 'lucide-react';

export function Dashboard() {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-surface border-b border-border sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
                    <div className="bg-balance p-2 rounded-lg">
                        <Wallet className="h-6 w-6 text-white" />
                    </div>
                    <h1 className="text-xl font-bold text-text-primary">Personal Budget</h1>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* KPI Cards */}
                <DashboardCards />

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <IncomeExpenseBarChart />
                    <ExpensePieChart />
                </div>

                {/* Transactions Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-1 sticky top-24">
                        <TransactionForm />
                    </div>
                    <div className="lg:col-span-2">
                        <TransactionList />
                    </div>
                </div>

            </main>
        </div>
    );
}
