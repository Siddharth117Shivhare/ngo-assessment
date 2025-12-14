# NGO Reporting Application

A scalable web application for NGOs to track and report their impact, featuring individual and bulk reporting capabilities with an admin dashboard.

## Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.1**
- **Spring Data JPA**
- **H2 Database** (File-based persistence)
- **OpenCSV** (for bulk processing)
- **Lombok**

### Frontend
- **React 18** (Vite)
- **Tailwind CSS**
- **Axios**
- **React Router**

## Features
- **Submit Report**: Single monthly report submission.
- **Bulk Upload**: Upload CSV files for batch processing with async job tracking.
- **Dashboard**: Aggregate statistics for specific months.
- **Idempotency**: Prevents duplicate reports for the same NGO/Month.

## Setup Instructions

### Prerequisites
- Java 17+
- Node.js & npm

### Backend Setup
1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The backend will start on `http://localhost:8080`.

### Frontend Setup
1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`.

## Usage

1. **Submit Report**: Go to Home page, fill the form.
2. **Bulk Upload**: Go to "Bulk Upload", upload a CSV.
   - **CSV Format**: `NgoId, Month (YYYY-MM), PeopleHelped, EventsConducted, FundsUtilized`
   - Example Row: `NGO-101,2024-01,500,5,10000.00`
3. **Dashboard**: View aggregated stats.

## Improvements for Production
- **Database**: Switch from H2 to PostgreSQL/MySQL.
- **Security**: Add Authentication/Authorization (OAuth2/JWT).
- **Storage**: Store uploaded CSVs in S3 instead of processing streams directly if large.
- **Queue**: Use RabbitMQ/Kafka for robust async job queues.
