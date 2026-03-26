import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import PatientStratification from './pages/PatientStratification';
import ClinicalDecisionSupport from './pages/ClinicalDecisionSupport';
import RealWorldEvidence from './pages/RealWorldEvidence';
import TrialEnrichment from './pages/TrialEnrichment';
import Settings from './pages/Settings';

// Page mapping
const pages = {
  dashboard: Dashboard,
  stratification: PatientStratification,
  cds: ClinicalDecisionSupport,
  rwe: RealWorldEvidence,
  trials: TrialEnrichment,
  settings: Settings
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
  };

  const PageComponent = pages[currentPage] || Dashboard;

  return (
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      <PageComponent />
    </Layout>
  );
}
