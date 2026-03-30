import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import MatrixLoading from './components/MatrixLoading';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import GameDev from './components/GameDev';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';

const BackendRedirect = () => {
  window.location.href = 'http://localhost:8000/login';
  return <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Redirecting to Admin Panel...</div>;
};

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<BackendRedirect />} />
        <Route path="/admin" element={<BackendRedirect />} />
      </Routes>
    </div>
  );
}
export default App;