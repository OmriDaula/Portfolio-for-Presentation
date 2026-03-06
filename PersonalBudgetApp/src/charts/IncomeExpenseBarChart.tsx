import { useEffect, useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import type { ChartData } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../database/db';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export function IncomeExpenseBarChart() {
    const transactions = useLiveQuery(() => db.transactions.toArray()) || [];

    const [chartData, setChartData] = useState<ChartData<'bar'>>({
        labels: ['Overview'],
        datasets: []
    });

    useEffect(() => {
        let income = 0;
        let expense = 0;

        transactions.forEach(t => {
            if (t.type === 'income') income += t.amount;
            else expense += t.amount;
        });

        setChartData({
            labels: ['Financial Overview'],
            datasets: [
                {
                    label: 'Total Income',
                    data: [income],
                    backgroundColor: '#10b981', // green
                    borderRadius: 6,
                },
                {
                    label: 'Total Expenses',
                    data: [expense],
                    backgroundColor: '#ef4444', // red
                    borderRadius: 6,
                }
            ]
        });
    }, [transactions]);

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top' as const,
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
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#e2e8f0',
                    drawBorder: false,
                },
                ticks: {
                    font: { family: 'Inter', size: 12 },
                    color: '#64748b',
                    callback: function (value: any) {
                        return '$' + value;
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    font: { family: 'Inter', size: 12 },
                    color: '#64748b'
                }
            }
        }
    };

    return (
        <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border h-[400px]">
            <h2 className="text-lg font-semibold mb-4">Income vs Expenses</h2>
            <div className="h-[320px]">
                <Bar options={options} data={chartData} />
            </div>
        </div>
    );
}
