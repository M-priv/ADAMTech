import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Users, TrendingDown, Clock, Building2, FileDown, CheckSquare, Square, X, ShieldCheck } from 'lucide-react';

// RWE Summary KPIs
const rweKPIs = [
  {
    label: 'Patients with PGx-Informed Prescribing',
    value: '8,941',
    icon: Users,
    color: '#2E75B6'
  },
  {
    label: 'Average ADR Reduction (PGx vs Non-PGx)',
    value: '34.2%',
    icon: TrendingDown,
    color: '#4A8C5C'
  },
  {
    label: 'Avg. Time to Therapeutic Response',
    value: '2.1 wks faster',
    icon: Clock,
    color: '#2E75B6'
  },
  {
    label: 'Hospitalisation Rate Reduction',
    value: '18.7%',
    icon: Building2,
    color: '#4A8C5C'
  }
];

// Grouped bar chart data — PGx-guided vs standard-of-care
const comparisonData = [
  { metric: 'ADR Rate', pgx: 12.4, standard: 18.9 },
  { metric: 'Response Rate', pgx: 78.6, standard: 61.3 },
  { metric: 'Treatment Switching', pgx: 8.2, standard: 19.7 },
  { metric: 'Hospitalisation', pgx: 5.1, standard: 6.3 }
];

// Longitudinal outcomes — 12-month tracking
const longitudinalData = [
  { month: 'Jan', pgx: 72, standard: 60 },
  { month: 'Feb', pgx: 74, standard: 61 },
  { month: 'Mar', pgx: 76, standard: 60 },
  { month: 'Apr', pgx: 77, standard: 59 },
  { month: 'May', pgx: 79, standard: 58 },
  { month: 'Jun', pgx: 80, standard: 59 },
  { month: 'Jul', pgx: 82, standard: 58 },
  { month: 'Aug', pgx: 83, standard: 57 },
  { month: 'Sep', pgx: 85, standard: 58 },
  { month: 'Oct', pgx: 86, standard: 57 },
  { month: 'Nov', pgx: 87, standard: 56 },
  { month: 'Dec', pgx: 89, standard: 56 }
];

// Evidence package builder items
const evidenceItems = [
  { id: 'adr', label: 'Adverse Drug Reaction Analysis' },
  { id: 'response', label: 'Therapeutic Response Data' },
  { id: 'hosp', label: 'Hospitalisation Rate Comparison' },
  { id: 'cost', label: 'Cost-Effectiveness Analysis' },
  { id: 'demo', label: 'Patient Demographics & Stratification' },
  { id: 'outcomes', label: 'Longitudinal Outcomes (12-month)' }
];

// Custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900 text-sm mb-1">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
            {entry.name === 'Response Rate' || entry.dataKey === 'pgx' || entry.dataKey === 'standard' ? '%' : '%'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function RealWorldEvidence() {
  const [selected, setSelected] = useState(['adr', 'response', 'outcomes']);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('csv');
  const [phiRedaction, setPhiRedaction] = useState({
    names: true,
    mrn: true,
    dob: true,
    contact: true
  });

  const allPhiRedacted = Object.values(phiRedaction).every(Boolean);
  const isExportDisabled = selected.length === 0;

  const toggleItem = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const togglePhiRedaction = (key) => {
    setPhiRedaction((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const closeExportModal = () => {
    setIsExportModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Real-World Evidence</h1>
        <p className="text-sm text-gray-500 mt-1">
          Aggregate outcomes data and PGx intervention effectiveness analysis
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {rweKPIs.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{kpi.label}</p>
                </div>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${kpi.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: kpi.color }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Grouped Bar Chart — PGx vs Standard */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            PGx-Guided vs Standard-of-Care Outcomes
          </h3>
          <p className="text-sm text-gray-500 mb-4">Comparison across key clinical metrics (%)</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={comparisonData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="metric"
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12 }}
              />
              <Bar
                dataKey="pgx"
                name="PGx-Guided"
                fill="#2E75B6"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="standard"
                name="Standard-of-Care"
                fill="#94A3B8"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Longitudinal Line Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            12-Month Longitudinal Outcomes
          </h3>
          <p className="text-sm text-gray-500 mb-4">Patient outcome score (% achieving target response)</p>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={longitudinalData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <YAxis
                domain={[40, 100]}
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="pgx"
                name="PGx-Optimised"
                stroke="#2E75B6"
                strokeWidth={2}
                dot={{ fill: '#2E75B6', strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, fill: '#2E75B6' }}
              />
              <Line
                type="monotone"
                dataKey="standard"
                name="Standard Care"
                stroke="#94A3B8"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#94A3B8', strokeWidth: 2, r: 3 }}
                activeDot={{ r: 5, fill: '#94A3B8' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Evidence Package Builder */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="text-base font-semibold text-gray-900">Evidence Package Builder</h3>
            <p className="text-sm text-gray-500 mt-0.5">
              Select data elements to include in your evidence submission
            </p>
          </div>
          <span className="text-sm text-gray-500">
            {selected.length} of {evidenceItems.length} selected
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {evidenceItems.map((item) => {
            const isChecked = selected.includes(item.id);
            return (
              <button
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors ${
                  isChecked
                    ? 'border-[#2E75B6] bg-blue-50'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-5 h-5 text-[#2E75B6] flex-shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-gray-300 flex-shrink-0" />
                )}
                <span className={`text-sm ${isChecked ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="px-5 py-2.5 bg-[#2E75B6] text-white text-sm font-medium rounded-lg hover:bg-[#245d92] transition-colors flex items-center gap-2"
          >
            <FileDown className="w-4 h-4" />
            Generate Payer Evidence Package
          </button>
          <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <FileDown className="w-4 h-4" />
            Generate HTA Submission Report
          </button>
          <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <FileDown className="w-4 h-4" />
            Export for Label Expansion Dossier
          </button>
        </div>
      </div>

      {isExportModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={closeExportModal}
        >
          <div
            className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-5">
              <h3 className="text-lg font-semibold text-gray-900">Export Evidence Package</h3>
              <button
                onClick={closeExportModal}
                className="p-1 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                aria-label="Close export modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium text-gray-900 mb-2">Export Format</p>
                <div className="inline-flex p-1 bg-gray-100 rounded-lg">
                  <button
                    onClick={() => setExportFormat('csv')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      exportFormat === 'csv'
                        ? 'bg-white text-[#2E75B6] shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    CSV
                  </button>
                  <button
                    onClick={() => setExportFormat('excel')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                      exportFormat === 'excel'
                        ? 'bg-white text-[#2E75B6] shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Excel
                  </button>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-medium text-gray-900">PHI Redaction</p>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      allPhiRedacted
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    <ShieldCheck className={`w-3.5 h-3.5 ${allPhiRedacted ? 'text-green-600' : 'text-amber-600'}`} />
                    HIPAA Safe Harbor {allPhiRedacted ? 'Compliant' : 'Review Required'}
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { key: 'names', label: 'Redact Patient Names' },
                    { key: 'mrn', label: 'Redact MRN/IDs' },
                    { key: 'dob', label: 'Redact Dates of Birth' },
                    { key: 'contact', label: 'Redact Contact Info' }
                  ].map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => togglePhiRedaction(item.key)}
                      className="w-full flex items-center justify-between text-left"
                    >
                      <span className="text-sm text-gray-700">{item.label}</span>
                      <div
                        className={`rounded-full w-11 h-6 p-1 transition-colors ${
                          phiRedaction[item.key] ? 'bg-[#2E75B6]' : 'bg-gray-200'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full transition-transform ${
                            phiRedaction[item.key] ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={closeExportModal}
                className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={isExportDisabled}
                className="px-4 py-2 bg-[#2E75B6] text-white text-sm font-medium rounded-lg hover:bg-[#245d92] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Export
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
