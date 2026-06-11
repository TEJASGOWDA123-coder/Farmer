// @ts-nocheck
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ReferenceDashboard from './pages/ReferenceDashboard';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FormPage from './pages/FormPage';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ReferenceDashboard />} />

        {/* We restore the functional pages wrapped in the Navbar for standard flow */}
        <Route path="/login" element={<><Navbar /><div style={{ paddingTop: '60px' }}><Login /></div></>} />
        <Route path="/register" element={<><Navbar /><div style={{ paddingTop: '60px' }}><Register /></div></>} />
        <Route path="/dashboard" element={<><Navbar /><div style={{ paddingTop: '60px' }}><Dashboard /></div></>} />
        <Route path="/form" element={<><Navbar /><div style={{ paddingTop: '60px' }}><FormPage /></div></>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
