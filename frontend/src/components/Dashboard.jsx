import React, { useState, useEffect } from 'react';
import { reportService } from '../api';

const Dashboard = () => {
    // Default to current month or something reasonable
    const [month, setMonth] = useState('2024-01');
    const [stats, setStats] = useState({
        totalNgos: 0,
        totalPeopleHelped: 0,
        totalEventsConducted: 0,
        totalFundsUtilized: 0
    });

    useEffect(() => {
        fetchStats();
    }, [month]);

    const fetchStats = async () => {
        try {
            const response = await reportService.getDashboardStats(month);
            setStats(response.data);
        } catch (error) {
            console.error("Error fetching stats", error);
        }
    };

    const StatCard = ({ title, value, color }) => (
        <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color}`}>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{value}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
                <div className="flex items-center space-x-2">
                    <label className="text-sm font-medium text-gray-700">Select Month:</label>
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="border border-gray-300 rounded-md p-1 bg-gray-50"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total NGOs Reporting"
                    value={stats.totalNgos}
                    color="border-blue-500"
                />
                <StatCard
                    title="People Helped"
                    value={stats.totalPeopleHelped.toLocaleString()}
                    color="border-green-500"
                />
                <StatCard
                    title="Events Conducted"
                    value={stats.totalEventsConducted.toLocaleString()}
                    color="border-purple-500"
                />
                <StatCard
                    title="Funds Utilized"
                    value={`₹${stats.totalFundsUtilized.toLocaleString()}`}
                    color="border-yellow-500"
                />
            </div>

            {/* Can add charts here in future */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded bg-gray-50">
                        <p className="font-medium">Export Data</p>
                        <p className="text-sm text-gray-500 mb-2">Download summary report for this month.</p>
                        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">Download CSV</button>
                    </div>
                    <div className="p-4 border rounded bg-gray-50">
                        <p className="font-medium">System Health</p>
                        <p className="text-sm text-gray-500 mb-2">All services operational.</p>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Healthy
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
