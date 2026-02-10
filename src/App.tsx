import './App.css'
import Home from './pages/Home/Home'

import { Routes, Route } from 'react-router-dom';
import Tracking from './pages/Tracking/Tracking';

import UserDashboard from './pages/UserDashboard/UserDashboard';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tracking" element={<Tracking />} />
      <Route path="/dashboard" element={<UserDashboard />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  )
}

export default App
