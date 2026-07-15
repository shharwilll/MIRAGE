// src/App.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import EmailAnalyzer from './pages/EmailAnalyzer';
import UrlAnalyzer from './pages/UrlAnalyzer';
import SimulationLab from './pages/SimulationLab';
import Dashboard from './pages/Dashboard';
import Methodology from './pages/Methodology';

import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';

function DashboardApp() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'email-analyzer':
        return <EmailAnalyzer />;
      case 'url-analyzer':
        return <UrlAnalyzer />;
      case 'simulation-lab':
        return <SimulationLab />;
      case 'dashboard':
        return <Dashboard />;
      case 'methodology':
        return <Methodology />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <DashboardApp />
      </ProtectedRoute>
    </AuthProvider>
  );
}

