import React, { useState } from 'react';
import { reportService } from '../api';

const ReportForm = () => {
    const [formData, setFormData] = useState({
        ngoId: '',
        month: '',
        peopleHelped: '',
        eventsConducted: '',
        fundsUtilized: ''
    });
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await reportService.submitReport(formData);
            setMessage({ type: 'success', text: 'Report submitted successfully!' });
            setFormData({ ngoId: '', month: '', peopleHelped: '', eventsConducted: '', fundsUtilized: '' });
        } catch (error) {
            console.error(error)
            setMessage({ type: 'error', text: 'Failed to submit report' });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Submit Monthly Report</h2>

            {message && (
                <div className={`p-4 mb-4 rounded ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">NGO ID</label>
                    <input
                        type="text"
                        name="ngoId"
                        value={formData.ngoId}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Month</label>
                    <input
                        type="month"
                        name="month"
                        value={formData.month}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">People Helped</label>
                    <input
                        type="number"
                        name="peopleHelped"
                        value={formData.peopleHelped}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Events Conducted</label>
                    <input
                        type="number"
                        name="eventsConducted"
                        value={formData.eventsConducted}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Funds Utilized (₹)</label>
                    <input
                        type="number"
                        step="0.01"
                        name="fundsUtilized"
                        value={formData.fundsUtilized}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    Submit Report
                </button>
            </form>
        </div>
    );
};

export default ReportForm;
