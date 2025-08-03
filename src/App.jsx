import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Login from './Components/Login';
import Signup from './Components/Signup';
import Dashboard from './Pages/Dashboard';
import Home from './Pages/Home';
import Analytics from './Pages/Analytics';
import Settings from './Pages/Settings';
import './App.css';

function App() {
  return (

    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<Home />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>

  );
}

export default App;

