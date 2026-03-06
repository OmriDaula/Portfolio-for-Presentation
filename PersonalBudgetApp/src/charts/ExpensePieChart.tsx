import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from 'chart.js';
import type { ChartData } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/db';

ChartJS.register(ArcElement, Tooltip, Legend);

// A color palette for the pie chart
const PIE_COLORS = [
    '#3b82f6', // blue
    '#f59e0b', // amber
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#10b981', // green
    '#ef4444', // red
    '#06b6d4', // cyan
];

export function ExpensePieChart() {
    const transactions = useLiveQuery(() => db.transactions.toArray()) || [];
    const categoriesDb = useLiveQuery(() => db.categories.toArray()) || [];

    const [chartData, setChartData] = useState<ChartData<'pie'>>({
        labels: [],
        datasets: []
    });

    useEffect(() => {
        // Only looking at expenses for this pie chart
        const expenses = transactions.filter(t => t.type === 'expense');

        if (expenses.length === 0 || categoriesDb.length === 0) {
            setChartData({
                labels: ['No Data'],
                datasets: [{ data: [1], backgroundColor: ['#e2e8f0'], borderWidth: 0 }]
            });
            return;
        }

        // Group expenses by category name
        const categoryTotals: Record<string, number> = {};

        expenses.forEach(expense => {
            const categoryName = categoriesDb.find(c => c.id === expense.categoryId)?.name || 'Unknown';
            categoryTotals[categoryName] = (categoryTotals[categoryName] || 0) + expense.amount;
        });

        const labels = Object.keys(categoryTotals);
        const data = Object.values(categoryTotals);

        setChartData({
            labels,
            datasets: [
                {
                    data,
                    backgroundColor: PIE_COLORS.slice(0, labels.length),
                    borderWidth: 2,
                    borderColor: '#ffffff',
                    hoverOffset: 4
                }
            ]
        });
    }, [transactions, categoriesDb]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right' as const,
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: { family: 'Inter', size: 13 }
                }
            },
            tooltip: {
                backgroundColor: '#0f172a',
                titleFont: { family: 'Inter', size: 14 },
                bodyFont: { family: 'Inter', size: 13 },
                padding: 12,
                cornerRadius: 8,
                callbacks: {
                    label: function (context: any) {
                        let label = context.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed);
                        }
                        return label;
                    }
                }
            }
        }
    };

    return (
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border h-[400px]">
            <h2 className="text-lg font-semibold mb-4 text-center md:text-left">Expenses by Category</h2>
            <div className="h-[320px] flex items-center justify-center">
                <Pie data={chartData} options={options} />
            </div>
        </div>
    );
}
