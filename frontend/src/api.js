import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const reportService = {
    submitReport: (data) => api.post('/report', data),
    uploadBulkReports: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/reports/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },
    getJobStatus: (jobId) => api.get(`/job-status/${jobId}`),
    getDashboardStats: (month) => api.get(`/dashboard`, { params: { month } }),
};

export default api;
