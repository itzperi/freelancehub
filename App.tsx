import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import JobListings from './pages/JobListings';
import PostJob from './pages/PostJob';

// Placeholder components for Dashboards
const FreelancerDashboard = () => (
    <div className="max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-4">Freelancer Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here are your active proposals and current jobs.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Active Jobs</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">2</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Total Earnings</h3>
                <p className="text-3xl font-bold text-green-600 mt-2">₹45,000</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Proposals Sent</h3>
                <p className="text-3xl font-bold text-purple-600 mt-2">12</p>
            </div>
        </div>
    </div>
);

const ClientDashboard = () => (
    <div className="max-w-7xl mx-auto py-12 px-4">
        <h1 className="text-3xl font-bold mb-4">Client Dashboard</h1>
        <p className="text-gray-600">Manage your job postings and hire top talent.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Active Postings</h3>
                <p className="text-3xl font-bold text-blue-600 mt-2">3</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Applications</h3>
                <p className="text-3xl font-bold text-green-600 mt-2">48</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">Total Spent</h3>
                <p className="text-3xl font-bold text-purple-600 mt-2">₹1.2L</p>
            </div>
        </div>
    </div>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white text-slate-900 font-sans">
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs" element={<JobListings />} />
          <Route path="/post-job" element={<PostJob />} />
          
          {/* Protected Routes Mockups */}
          <Route path="/dashboard/freelancer" element={<FreelancerDashboard />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;