import React, { useState, useMemo } from 'react';
import { X, Filter, RotateCcw, FileText, Flag, Dna, AlertCircle } from 'lucide-react';
import { cohortData } from '../data/syntheticData';

const geneOptions = ['All Genes', 'CYP2C19', 'CYP2D6', 'CYP2C9', 'CYP3A4', 'CYP3A5', 'VKORC1', 'SLCO1B1', 'DPYD', 'UGT1A1'];
const phenotypeOptions = ['All Phenotypes', 'Normal Metaboliser', 'Intermediate Metaboliser', 'Poor Metaboliser', 'Rapid Metaboliser', 'Ultra-Rapid Metaboliser'];
const riskOptions = ['All Levels', 'Low', 'Medium', 'High', 'Critical'];

const riskColors = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-red-100 text-red-700',
  Critical: 'bg-red-200 text-red-900'
};

const adherenceColors = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-700'
};

const phenotypeDistribution = [
  { label: 'Normal Metabolisers', pct: 58, color: 'bg-[#2E75B6]' },
  { label: 'Intermediate Metabolisers', pct: 26, color: 'bg-[#60A5FA]' },
  { label: 'Poor Metabolisers', pct: 10, color: 'bg-[#F59E0B]' },
  { label: 'Rapid/Ultra-Rapid', pct: 6, color: 'bg-[#4A8C5C]' }
];

function getConfidenceScore(id) {
  // Deterministic pseudo-random based on id
  const num = id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return 85 + (num % 14);
}

export default function PatientStratification() {
  const [geneFilter, setGeneFilter] = useState('All Genes');
  const [phenoFilter, setPhenoFilter] = useState('All Phenotypes');
  const [riskFilter, setRiskFilter] = useState('All Levels');
  const [selectedCohort, setSelectedCohort] = useState(null);

  const filtered = useMemo(() => {
    return cohortData.filter(row => {
      if (geneFilter !== 'All Genes' && !row.genotype.startsWith(geneFilter)) return false;
      if (phenoFilter !== 'All Phenotypes' && row.phenotype !== phenoFilter) return false;
      if (riskFilter !== 'All Levels' && row.riskScore !== riskFilter) return false;
      return true;
    });
  }, [geneFilter, phenoFilter, riskFilter]);

  const resetFilters = () => {
    setGeneFilter('All Genes');
    setPhenoFilter('All Phenotypes');
    setRiskFilter('All Levels');
  };

  const getRefillGapText = cohort => {
    if (!cohort.refillGaps) return 'No gaps';
    return `${cohort.refillGaps} gap${cohort.refillGaps > 1 ? 's' : ''} in last 6mo`;
  };

  const getTherapySwitchText = cohort => {
    if (!cohort.therapySwitches) return 'No switches';
    if (cohort.drug === 'Cardivex' || cohort.drug === 'clopidogrel') {
      return `${cohort.therapySwitches} switch${cohort.therapySwitches > 1 ? 'es' : ''} (clopidogrel -> ticagrelor)`;
    }
    return `${cohort.therapySwitches} switch${cohort.therapySwitches > 1 ? 'es' : ''} in regimen`;
  };

  const getComorbidityBurden = cohort => {
    if (cohort.comorbidityCount >= 3) return `High (${cohort.comorbidityCount} conditions)`;
    return `Low (${cohort.comorbidityCount} condition${cohort.comorbidityCount > 1 ? 's' : ''})`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Patient Stratification</h1>
        <p className="text-sm text-gray-500 mt-1">
          Analyse and stratify patient cohorts based on pharmacogenomic profiles
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Filter className="w-4 h-4" />
            Filters
          </div>
          <select
            value={geneFilter}
            onChange={e => setGeneFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6]"
          >
            {geneOptions.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <select
            value={phenoFilter}
            onChange={e => setPhenoFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6]"
          >
            {phenotypeOptions.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <select
            value={riskFilter}
            onChange={e => setRiskFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6]"
          >
            {riskOptions.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <div className="ml-auto text-sm text-gray-500">
            {filtered.length} of {cohortData.length} cohorts
          </div>
        </div>
      </div>

      {/* Main content: Table + Detail Panel */}
      <div className="flex gap-6">
        {/* Results Table */}
        <div className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${selectedCohort ? 'flex-1' : 'w-full'}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Cohort ID</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Gene-Drug Pair</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Phenotype</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Site</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Risk</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Adherence</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Recommendation</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-600">Updated</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row, i) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedCohort(row)}
                    className={`border-b border-gray-100 cursor-pointer transition-colors
                      ${selectedCohort?.id === row.id ? 'bg-blue-50' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                      hover:bg-blue-50`}
                  >
                    <td className="px-4 py-3 font-medium text-gray-900">{row.id}</td>
                    <td className="px-4 py-3 text-gray-700">
                      <span className="font-mono text-xs">{row.genotype}</span>
                      <span className="text-gray-400 mx-1">·</span>
                      <span>{row.drug}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{row.phenotype}</td>
                    <td className="px-4 py-3 text-gray-700 max-w-[180px] truncate">{row.siteName}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${riskColors[row.riskScore] || 'bg-gray-100 text-gray-600'}`}>
                        {row.riskScore}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${adherenceColors[row.adherenceRisk] || 'bg-gray-100 text-gray-600'}`}>
                        {row.adherenceRisk || 'Unknown'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-700">{row.recommendation}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{row.lastUpdated}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-12 text-center text-gray-400">
                      No cohorts match the current filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail Panel */}
        {selectedCohort && (
          <div className="w-96 bg-white rounded-lg border border-gray-200 shadow-sm p-6 flex-shrink-0 self-start sticky top-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Cohort Detail</p>
                <h3 className="text-lg font-semibold text-gray-900 mt-1">{selectedCohort.id}</h3>
              </div>
              <button
                onClick={() => setSelectedCohort(null)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Info Grid */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <Dna className="w-4 h-4 text-[#2E75B6] mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Genotype & Phenotype</p>
                  <p className="text-sm font-medium text-gray-900 font-mono">{selectedCohort.genotype}</p>
                  <p className="text-sm text-gray-600">{selectedCohort.phenotype}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Drug</p>
                  <p className="text-sm font-medium text-gray-900">{selectedCohort.drug}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Risk Score</p>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mt-0.5 ${riskColors[selectedCohort.riskScore]}`}>
                    {selectedCohort.riskScore}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Recommendation</p>
                <p className="text-sm font-medium text-gray-900">{selectedCohort.recommendation}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Clinical Site</p>
                <p className="text-sm text-gray-900">{selectedCohort.siteName}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Enrolled</p>
                  <p className="text-sm text-gray-900">{selectedCohort.enrollmentDate}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Last Updated</p>
                  <p className="text-sm text-gray-900">{selectedCohort.lastUpdated}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#2E75B6]" />
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Adherence Risk Assessment</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${adherenceColors[selectedCohort.adherenceRisk] || 'bg-gray-100 text-gray-600'}`}>
                  {selectedCohort.adherenceRisk} Risk
                </span>
              </div>
              <div className="space-y-2">
                <div className="bg-white rounded-lg border border-gray-200 px-3 py-2">
                  <p className="text-xs text-gray-500">Refill Gaps</p>
                  <p className={`text-sm font-medium ${selectedCohort.refillGaps > 0 ? 'text-red-700' : 'text-green-700'}`}>
                    {getRefillGapText(selectedCohort)}
                  </p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 px-3 py-2">
                  <p className="text-xs text-gray-500">Therapy Switches</p>
                  <p className="text-sm font-medium text-gray-900">{getTherapySwitchText(selectedCohort)}</p>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 px-3 py-2">
                  <p className="text-xs text-gray-500">Comorbidity Burden</p>
                  <p className={`text-sm font-medium ${selectedCohort.comorbidityCount >= 3 ? 'text-red-700' : 'text-green-700'}`}>
                    {getComorbidityBurden(selectedCohort)}
                  </p>
                </div>
              </div>
            </div>

            {/* Phenotype Distribution */}
            <div className="mb-6">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Phenotype Distribution</p>
              <div className="space-y-2">
                {phenotypeDistribution.map(item => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="text-xs text-gray-600 w-32 truncate">{item.label}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                    <span className="text-xs text-gray-500 w-8 text-right">{item.pct}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Stratification Score</p>
              <p className="text-xs text-gray-500 mb-2">Composite score (1-100) based on genotype, treatment history, and demographics</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-100 rounded-full h-3">
                  <div
                    className="bg-[#2E75B6] h-3 rounded-full"
                    style={{ width: `${selectedCohort.stratificationScore || getConfidenceScore(selectedCohort.id)}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {selectedCohort.stratificationScore || getConfidenceScore(selectedCohort.id)} / 100
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-[#2E75B6] text-white text-sm font-medium rounded-lg hover:bg-[#245d92] transition-colors flex items-center justify-center gap-2">
                <FileText className="w-4 h-4" />
                Generate Report
              </button>
              <button className="w-full px-4 py-2 border border-amber-300 text-amber-700 text-sm font-medium rounded-lg hover:bg-amber-50 transition-colors flex items-center justify-center gap-2">
                <Flag className="w-4 h-4" />
                Flag for Review
              </button>
              <button
                onClick={() => setSelectedCohort(null)}
                className="w-full px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
