import React, { useState, useEffect } from 'react';
import { reportService } from '../api';

const BulkUpload = () => {
    const [file, setFile] = useState(null);
    const [jobId, setJobId] = useState(null);
    const [jobStatus, setJobStatus] = useState(null);
    const [uploadError, setUploadError] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setUploadError(null);
    };

    const handleUpload = async () => {
        if (!file) return;
        try {
            const response = await reportService.uploadBulkReports(file);
            setJobId(response.data.jobId);
        } catch (error) {
            setUploadError('Upload failed. Please try again.');
        }
    };

    useEffect(() => {
        let interval;
        if (jobId && (!jobStatus || (jobStatus.status !== 'COMPLETED' && jobStatus.status !== 'FAILED'))) {
            interval = setInterval(async () => {
                try {
                    const response = await reportService.getJobStatus(jobId);
                    setJobStatus(response.data);
                } catch (error) {
                    console.error("Polling error", error);
                }
            }, 2000);
        }
        return () => clearInterval(interval);
    }, [jobId, jobStatus]);

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Bulk Upload Reports</h2>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload CSV File</label>
                <div className="flex items-center space-x-4">
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-indigo-50 file:text-indigo-700
              hover:file:bg-indigo-100"
                    />
                    <button
                        onClick={handleUpload}
                        disabled={!file}
                        className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                    >
                        Upload
                    </button>
                </div>
                <p className="mt-2 text-sm text-gray-500">Format: NgoId, Month (YYYY-MM), PeopleHelped, EventsConducted, FundsUtilized</p>

                {uploadError && <p className="mt-2 text-red-600">{uploadError}</p>}
            </div>

            {jobStatus && (
                <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="font-semibold text-lg mb-2">Processing Status</h3>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <p className="text-sm text-gray-500">Status</p>
                            <p className={`font-medium ${jobStatus.status === 'COMPLETED' ? 'text-green-600' :
                                    jobStatus.status === 'FAILED' ? 'text-red-600' : 'text-blue-600'
                                }`}>{jobStatus.status}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Processed / Total</p>
                            <p className="font-medium">{jobStatus.processedRecords} / {jobStatus.totalRecords > 0 ? jobStatus.totalRecords : 'Unknown'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Success</p>
                            <p className="font-medium text-green-600">{jobStatus.successCount}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Failures</p>
                            <p className="font-medium text-red-600">{jobStatus.failureCount}</p>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    {jobStatus.totalRecords > 0 && (
                        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-4">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${(jobStatus.processedRecords / jobStatus.totalRecords) * 100}%` }}></div>
                        </div>
                    )}

                    {jobStatus.errorLog && (
                        <div className="mt-4">
                            <p className="text-sm font-medium text-red-600 mb-1">Errors:</p>
                            <pre className="text-xs bg-red-50 p-2 rounded overflow-x-auto whitespace-pre-wrap">{jobStatus.errorLog}</pre>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default BulkUpload;
