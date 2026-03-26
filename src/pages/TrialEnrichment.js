import React from 'react';
import { FlaskConical, MapPin, Calendar, ChevronRight, Clock, Users } from 'lucide-react';
import { trialData, sitePerformanceData } from '../data/syntheticData';

// Status badge styles
const statusStyles = {
  Active: 'bg-green-100 text-green-700',
  Recruiting: 'bg-blue-100 text-blue-700',
  Pending: 'bg-gray-100 text-gray-600'
};

// Compliance rate color helper
function complianceColor(rate) {
  if (rate >= 97) return 'text-green-600';
  if (rate >= 95) return 'text-[#2E75B6]';
  if (rate >= 93) return 'text-amber-600';
  return 'text-red-600';
}

// Recruitment funnel data
const funnelSteps = [
  { label: 'Total Population', count: 47832, pct: 100 },
  { label: 'PGx Screened', count: 31204, pct: 65.2 },
  { label: 'Genetically Qualified', count: 24124, pct: 50.4 },
  { label: 'Enrolled', count: 18342, pct: 38.3 },
  { label: 'Completed', count: 14892, pct: 31.1 }
];

// Featured trial extra data (for NCT-2026-0847)
const featuredTrial = {
  nctId: 'NCT-2026-0847',
  screeningTarget: 500,
  screened: 312,
  qualified: 248,
  qualificationRate: 79.5,
  weeksAhead: 6
};

function TrialCard({ trial, index }) {
  const isFeatured = index === 0;
  const progress = trial.targetEnrollment > 0
    ? Math.round((trial.currentEnrollment / trial.targetEnrollment) * 100)
    : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[trial.status]}`}>
              {trial.status}
            </span>
            <span className="text-xs text-gray-500">{trial.phase}</span>
          </div>
          <h3 className="text-base font-semibold text-gray-900">{trial.name}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{trial.sponsor}</p>
        </div>
        <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Trial info */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center gap-2 text-gray-600">
          <FlaskConical className="w-4 h-4 text-gray-400" />
          <span>{trial.indication}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span>{trial.sites.length} sites</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span>End: {trial.expectedEndDate}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Users className="w-4 h-4 text-gray-400" />
          <span>{trial.pgxEligible.toLocaleString()} PGx eligible</span>
        </div>
      </div>

      {/* Enrollment progress */}
      <div className="mb-3">
        <div className="flex items-center justify-between text-sm mb-1.5">
          <span className="text-gray-600">Enrollment Progress</span>
          <span className="font-medium text-gray-900">
            {trial.currentEnrollment.toLocaleString()} / {trial.targetEnrollment.toLocaleString()}
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-[#2E75B6] h-2.5 rounded-full transition-all"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">{progress}% enrolled</p>
      </div>

      {/* Gene / Phenotype criteria tags */}
      <div className="mb-3">
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Gene Criteria</p>
        <div className="flex flex-wrap gap-1.5">
          {trial.geneCriteria.map(gc => (
            <span key={gc} className="px-2 py-0.5 bg-blue-50 text-[#2E75B6] text-xs font-mono rounded">
              {gc}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Phenotype Criteria</p>
        <div className="flex flex-wrap gap-1.5">
          {trial.phenotypeCriteria.map(pc => (
            <span key={pc} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
              {pc}
            </span>
          ))}
        </div>
      </div>

      {/* Featured trial extras */}
      {isFeatured && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-3 text-center">
            <div>
              <p className="text-lg font-bold text-gray-900">{featuredTrial.nctId}</p>
              <p className="text-xs text-gray-500">NCT ID</p>
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {featuredTrial.screened}/{featuredTrial.screeningTarget}
              </p>
              <p className="text-xs text-gray-500">Screening</p>
            </div>
            <div>
              <p className="text-lg font-bold text-[#4A8C5C]">{featuredTrial.qualificationRate}%</p>
              <p className="text-xs text-gray-500">Qualification</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#4A8C5C]" />
                <p className="text-lg font-bold text-[#4A8C5C]">{featuredTrial.weeksAhead} wks</p>
              </div>
              <p className="text-xs text-gray-500">Ahead of schedule</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrialEnrichment() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Trial Enrichment</h1>
        <p className="text-sm text-gray-500 mt-1">
          Identify and enrol genetically eligible patients for clinical trials
        </p>
      </div>

      {/* Active Trials */}
      <div>
        <h2 className="text-base font-semibold text-gray-900 mb-3">Active Trials</h2>
        <div className="grid grid-cols-3 gap-4">
          {trialData.map((trial, i) => (
            <TrialCard key={trial.id} trial={trial} index={i} />
          ))}
        </div>
      </div>

      {/* Site Performance Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-base font-semibold text-gray-900">Site Performance</h3>
          <p className="text-sm text-gray-500 mt-0.5">PGx compliance and enrollment metrics across active sites</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 font-medium text-gray-600">Site Name</th>
                <th className="text-left px-6 py-3 font-medium text-gray-600">Location</th>
                <th className="text-right px-6 py-3 font-medium text-gray-600">Patients Enrolled</th>
                <th className="text-right px-6 py-3 font-medium text-gray-600">PGx Compliance</th>
                <th className="text-left px-6 py-3 font-medium text-gray-600">Avg. Turnaround</th>
                <th className="text-right px-6 py-3 font-medium text-gray-600">Active Trials</th>
                <th className="text-left px-6 py-3 font-medium text-gray-600">Last Sync</th>
              </tr>
            </thead>
            <tbody>
              {sitePerformanceData.map((site, i) => {
                const syncDate = new Date(site.lastDataSync);
                const syncLabel = syncDate.toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                });
                return (
                  <tr
                    key={site.id}
                    className={`border-b border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                  >
                    <td className="px-6 py-3 font-medium text-gray-900">{site.name}</td>
                    <td className="px-6 py-3 text-gray-600">{site.location}</td>
                    <td className="px-6 py-3 text-right text-gray-900 font-medium">
                      {site.patientsEnrolled.toLocaleString()}
                    </td>
                    <td className={`px-6 py-3 text-right font-semibold ${complianceColor(site.pgxComplianceRate)}`}>
                      {site.pgxComplianceRate}%
                    </td>
                    <td className="px-6 py-3 text-gray-700">{site.avgTimeToResult}</td>
                    <td className="px-6 py-3 text-right text-gray-900">{site.activeTrials}</td>
                    <td className="px-6 py-3 text-gray-500 text-xs">{syncLabel}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recruitment Funnel */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-1">Recruitment Funnel</h3>
        <p className="text-sm text-gray-500 mb-6">
          Patient journey from total population to trial completion
        </p>
        <div className="space-y-3 max-w-3xl mx-auto">
          {funnelSteps.map((step, i) => {
            // Width scales from 100% down to reflect funnel narrowing
            const widthPct = 100 - (i * 15);
            // Color gradient from light to dark blue
            const colors = ['#2E75B6', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'];
            const bgColor = colors[i] || '#BFDBFE';
            return (
              <div key={step.label} className="flex items-center gap-4">
                <div className="w-44 text-right">
                  <p className="text-sm font-medium text-gray-900">{step.label}</p>
                  <p className="text-xs text-gray-500">{step.count.toLocaleString()} patients</p>
                </div>
                <div className="flex-1">
                  <div
                    className="h-10 rounded-lg flex items-center justify-end pr-4 transition-all"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: bgColor,
                      minWidth: '80px'
                    }}
                  >
                    <span className="text-sm font-semibold text-white">
                      {step.pct}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-gray-500">
          <span className="w-3 h-3 rounded bg-[#2E75B6] inline-block" />
          Darker shading = earlier funnel stage
        </div>
      </div>
    </div>
  );
}
