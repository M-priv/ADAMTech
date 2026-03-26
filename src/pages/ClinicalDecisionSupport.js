import React, { useEffect, useState } from 'react';
import { Search, AlertTriangle, CheckCircle, Shield, Printer, MessageSquare, Sparkles } from 'lucide-react';

const patientProfile = {
  name: 'John M.',
  age: 67,
  sex: 'Male',
  mrn: 'MRN-2025-4817',
  medications: [
    { name: 'Clopidogrel', dose: '75mg', frequency: 'QD' },
    { name: 'Atorvastatin', dose: '40mg', frequency: 'QD' },
    { name: 'Lisinopril', dose: '20mg', frequency: 'QD' }
  ],
  pgxStatus: 'CYP2C19 *1/*2 (Intermediate Metaboliser)'
};

const drugGeneInteractions = [
  {
    gene: 'CYP2C19',
    genotype: '*1/*2',
    phenotype: 'Intermediate Metaboliser',
    impact: 'Clopidogrel, PPIs, SSRIs',
    status: 'caution',
    action: 'Consider alternative antiplatelet'
  },
  {
    gene: 'CYP2D6',
    genotype: '*1/*1',
    phenotype: 'Normal Metaboliser',
    impact: 'No action required',
    status: 'normal',
    action: 'Standard dosing'
  },
  {
    gene: 'CYP2C9',
    genotype: '*1/*1',
    phenotype: 'Normal Metaboliser',
    impact: 'No action required',
    status: 'normal',
    action: 'Standard dosing'
  },
  {
    gene: 'VKORC1',
    genotype: 'A/G',
    phenotype: 'Intermediate Sensitivity',
    impact: 'Warfarin dosing',
    status: 'caution',
    action: 'Dose adjustment if warfarin initiated'
  }
];

const statusStyles = {
  normal: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    badge: 'bg-green-100 text-green-700',
    dot: 'bg-green-500'
  },
  caution: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    badge: 'bg-amber-100 text-amber-700',
    dot: 'bg-amber-500'
  },
  danger: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    badge: 'bg-red-100 text-red-700',
    dot: 'bg-red-500'
  }
};

export default function ClinicalDecisionSupport() {
  const [queryText, setQueryText] = useState('');
  const [processing, setProcessing] = useState(true);

  const exampleQueries = [
    'Show CYP2C19 poor metabolisers on clopidogrel',
    'Find patients at risk for ADRs with current warfarin dose',
    'Which patients need alternative antiplatelet therapy?',
    'Summarize PGx risks for this patient before discharge'
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setProcessing(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!queryText.trim()) {
      return;
    }

    setProcessing(true);
    const timer = setTimeout(() => {
      setProcessing(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [queryText]);

  const handleRunQuery = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
    }, 900);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Clinical Decision Support</h1>
        <p className="text-sm text-gray-500 mt-1">
          PGx-guided treatment recommendations and drug-gene interaction alerts
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#2E75B6]" />
            <h3 className="text-base font-semibold text-gray-900">Natural Language Query</h3>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-4 w-4 h-4 text-gray-400" />
            <textarea
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Ask a clinical question in plain English..."
              rows={3}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6] resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            {exampleQueries.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setQueryText(example)}
                className="px-3 py-1.5 text-xs text-gray-700 bg-gray-50 border border-gray-200 rounded-full hover:border-[#2E75B6] hover:text-[#2E75B6] transition-colors"
              >
                {example}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {processing ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#2E75B6] animate-pulse" />
                  <span>AI Processing clinical query...</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Query ready - showing best matched patient context</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={handleRunQuery}
              className="px-4 py-2 bg-[#2E75B6] text-white text-sm font-medium rounded-lg hover:bg-[#245d92] transition-colors"
            >
              Run Query
            </button>
          </div>
        </div>

        {/* Patient Card */}
        <div className="border border-gray-200 rounded-lg p-5 bg-gray-50">
          <div className="grid grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Patient</p>
              <p className="text-sm font-semibold text-gray-900 mt-1">
                {patientProfile.name}, {patientProfile.age}, {patientProfile.sex}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{patientProfile.mrn}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Current Medications</p>
              <div className="mt-1 space-y-0.5">
                {patientProfile.medications.map(med => (
                  <p key={med.name} className="text-sm text-gray-700">
                    {med.name} {med.dose} <span className="text-gray-400">{med.frequency}</span>
                  </p>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">PGx Status</p>
              <p className="text-sm font-medium text-gray-900 mt-1">{patientProfile.pgxStatus}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Last Genotype Test</p>
              <p className="text-sm text-gray-900 mt-1">2025-01-12</p>
              <p className="text-xs text-gray-500 mt-0.5">Lab: Quest Diagnostics</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation Card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex">
          {/* Amber severity bar */}
          <div className="w-1.5 bg-[#D4A017] flex-shrink-0" />
          <div className="flex-1 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    ⚠️ CAUTION — CYP2C19 Intermediate Metaboliser Detected
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">AI-Generated Clinical Recommendation</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full flex-shrink-0">
                Confidence: 94%
              </span>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
              <p className="text-sm text-gray-800 leading-relaxed">
                Patient carries CYP2C19 *1/*2 genotype. Reduced CYP2C19 activity may lead to decreased
                activation of clopidogrel. Consider alternative antiplatelet therapy (e.g., ticagrelor or
                prasugrel) or PGx-guided dosing. <strong>CPIC Level A evidence.</strong>
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Shield className="w-3.5 h-3.5" />
              <span>Evidence: CPIC Guideline (2022), DPWG, FDA Table of PGx Biomarkers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Drug-Gene Interaction Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Drug-Gene Interaction Profile</h3>
          <p className="text-sm text-gray-500 mt-0.5">Complete pharmacogenomic assessment for this patient</p>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-6 py-3 font-medium text-gray-600">Gene</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Genotype</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Phenotype</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Impact</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Status</th>
              <th className="text-left px-6 py-3 font-medium text-gray-600">Recommended Action</th>
            </tr>
          </thead>
          <tbody>
            {drugGeneInteractions.map((row, i) => {
              const style = statusStyles[row.status];
              return (
                <tr
                  key={row.gene}
                  className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                >
                  <td className="px-6 py-3 font-semibold text-gray-900">{row.gene}</td>
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{row.genotype}</td>
                  <td className="px-6 py-3 text-gray-700">{row.phenotype}</td>
                  <td className="px-6 py-3 text-gray-600">{row.impact}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${style.badge}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                      {row.status === 'normal' ? 'Normal' : row.status === 'caution' ? 'Caution' : 'Alert'}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-700">{row.action}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-[#2E75B6] text-white text-sm font-medium rounded-lg hover:bg-[#245d92] transition-colors flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Accept Recommendation
          </button>
          <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
            Override with Reason
          </button>
          <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Request Consult
          </button>
          <button className="px-5 py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <Printer className="w-4 h-4" />
            Print Report
          </button>
        </div>
      </div>
    </div>
  );
}
