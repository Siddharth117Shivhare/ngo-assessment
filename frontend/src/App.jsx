import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import ReportForm from './components/ReportForm';
import BulkUpload from './components/BulkUpload';
import Dashboard from './components/Dashboard';

const NavLink = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link
      to={to}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${isActive
          ? 'bg-indigo-700 text-white'
          : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
        }`}
    >
      {children}
    </Link>
  );
};

// Wrap Nav in component to use useLocation
const Navigation = () => (
  <nav className="bg-indigo-600 shadow-lg">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <span className="text-white font-bold text-xl tracking-tight">NGO Impact</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/">Submit Report</NavLink>
              <NavLink to="/bulk">Bulk Upload</NavLink>
              <NavLink to="/dashboard">Admin Dashboard</NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 font-sans">
        <Navigation />

        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<ReportForm />} />
            <Route path="/bulk" element={<BulkUpload />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
