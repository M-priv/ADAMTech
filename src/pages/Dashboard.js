import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { Users, CheckCircle, TrendingDown, Building2, Database, ChevronRight } from 'lucide-react';

import {
  dashboardKPIs,
  metaboliserDistribution,
  stateDistribution,
  prescriptionTrend,
  recentAlerts
} from '../data/syntheticData';

// Icon mapping for KPI cards
const iconMap = {
  Users: Users,
  CheckCircle: CheckCircle,
  TrendingDown: TrendingDown,
  Building2: Building2,
  Database: Database
};

// Alert type colors
const alertColors = {
  warning: 'border-amber-400 bg-amber-50',
  info: 'border-blue-400 bg-blue-50',
  success: 'border-green-400 bg-green-50',
  critical: 'border-red-400 bg-red-50'
};

const alertTextColors = {
  warning: 'text-amber-700',
  info: 'text-blue-700',
  success: 'text-green-700',
  critical: 'text-red-700'
};

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// KPI Card Component
function KPICard({ kpi }) {
  const Icon = iconMap[kpi.icon] || Users;
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-3xl font-bold text-gray-900">
            {typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}
            {kpi.unit || ''}
          </p>
          {kpi.percentage !== undefined && (
            <p className="text-sm text-gray-500 mt-0.5">({kpi.percentage}%)</p>
          )}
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
}

// Alert Item Component
function AlertItem({ alert }) {
  return (
    <div 
      className={`border-l-4 rounded-r-lg p-3 mb-3 last:mb-0 ${alertColors[alert.type]}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className={`text-sm font-medium ${alertTextColors[alert.type]}`}>
            {alert.title}
          </h4>
          <p className="text-xs text-gray-600 mt-1">{alert.description}</p>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2">{alert.timestamp}</p>
    </div>
  );
}

export default function Dashboard() {
  const [hoveredState, setHoveredState] = useState(null);

  const stateTileLayout = [
    { abbr: 'AK', row: 0, col: 0 }, { abbr: 'ME', row: 0, col: 10 },
    { abbr: 'WI', row: 1, col: 5 }, { abbr: 'VT', row: 1, col: 9 }, { abbr: 'NH', row: 1, col: 10 },
    { abbr: 'WA', row: 2, col: 0 }, { abbr: 'ID', row: 2, col: 1 }, { abbr: 'MT', row: 2, col: 2 },
    { abbr: 'ND', row: 2, col: 3 }, { abbr: 'MN', row: 2, col: 4 }, { abbr: 'IL', row: 2, col: 5 },
    { abbr: 'MI', row: 2, col: 7 }, { abbr: 'NY', row: 2, col: 8 }, { abbr: 'MA', row: 2, col: 9 },
    { abbr: 'CT', row: 2, col: 10 }, { abbr: 'RI', row: 2, col: 11 },
    { abbr: 'OR', row: 3, col: 0 }, { abbr: 'NV', row: 3, col: 1 }, { abbr: 'WY', row: 3, col: 2 },
    { abbr: 'SD', row: 3, col: 3 }, { abbr: 'IA', row: 3, col: 4 }, { abbr: 'IN', row: 3, col: 5 },
    { abbr: 'OH', row: 3, col: 6 }, { abbr: 'PA', row: 3, col: 7 }, { abbr: 'NJ', row: 3, col: 8 },
    { abbr: 'CA', row: 4, col: 0 }, { abbr: 'UT', row: 4, col: 1 }, { abbr: 'CO', row: 4, col: 2 },
    { abbr: 'NE', row: 4, col: 3 }, { abbr: 'MO', row: 4, col: 4 }, { abbr: 'KY', row: 4, col: 5 },
    { abbr: 'WV', row: 4, col: 6 }, { abbr: 'VA', row: 4, col: 7 }, { abbr: 'MD', row: 4, col: 8 },
    { abbr: 'DE', row: 4, col: 9 },
    { abbr: 'AZ', row: 5, col: 1 }, { abbr: 'NM', row: 5, col: 2 }, { abbr: 'KS', row: 5, col: 3 },
    { abbr: 'AR', row: 5, col: 4 }, { abbr: 'TN', row: 5, col: 5 }, { abbr: 'NC', row: 5, col: 6 },
    { abbr: 'SC', row: 5, col: 7 }, { abbr: 'DC', row: 5, col: 8 },
    { abbr: 'OK', row: 6, col: 3 }, { abbr: 'LA', row: 6, col: 4 }, { abbr: 'MS', row: 6, col: 5 },
    { abbr: 'AL', row: 6, col: 6 }, { abbr: 'GA', row: 6, col: 7 },
    { abbr: 'HI', row: 7, col: 0 }, { abbr: 'TX', row: 7, col: 3 }, { abbr: 'FL', row: 7, col: 7 }
  ];

  const stateLookup = stateDistribution.reduce((acc, item) => {
    if (item.abbreviation) {
      acc[item.abbreviation] = item;
    }
    return acc;
  }, {});

  const maxPatients = Math.max(...stateDistribution.map((item) => item.patients), 0);

  const hexToRgb = (hex) => {
    const sanitized = hex.replace('#', '');
    return {
      r: parseInt(sanitized.slice(0, 2), 16),
      g: parseInt(sanitized.slice(2, 4), 16),
      b: parseInt(sanitized.slice(4, 6), 16)
    };
  };

  const rgbToHex = ({ r, g, b }) => {
    const toHex = (value) => value.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const startColor = hexToRgb('#EFF6FF');
  const endColor = hexToRgb('#1E40AF');

  const getTileColor = (patients, isInData) => {
    if (!isInData) {
      return '#F3F4F6';
    }

    const ratio = maxPatients > 0 ? patients / maxPatients : 0;
    const r = Math.round(startColor.r + (endColor.r - startColor.r) * ratio);
    const g = Math.round(startColor.g + (endColor.g - startColor.g) * ratio);
    const b = Math.round(startColor.b + (endColor.b - startColor.b) * ratio);

    return rgbToHex({ r, g, b });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Pharmacogenomics program overview and key metrics
          </p>
        </div>
        <div className="text-sm text-gray-500">
          Last updated: <span className="font-medium text-gray-700">Feb 27, 2025 at 11:45 AM</span>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-5 gap-4">
        {dashboardKPIs.map((kpi) => (
          <KPICard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      {/* Two Column Layout: Donut Chart + Alerts */}
      <div className="grid grid-cols-3 gap-6">
        {/* Donut Chart - CYP2C19 Distribution */}
        <div className="col-span-2 bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            CYP2C19 Metaboliser Distribution
          </h3>
          <div className="flex items-center">
            <div className="w-1/2">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={metaboliserDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {metaboliserDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => [`${value}%`, 'Percentage']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 pl-6">
              <div className="space-y-3">
                {metaboliserDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600 flex-1">{item.name}</span>
                    <span className="text-sm font-medium text-gray-900">{item.value}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  Based on <span className="font-medium">47,832</span> genotyped patients
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Alerts Panel */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-gray-900">Recent Alerts</h3>
            <button className="text-sm text-[#2E75B6] hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-0">
            {recentAlerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>

      {/* Full Width Row: Bar Chart + Line Chart */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            Patient Distribution by State
          </h3>
          <div className="relative">
            {hoveredState && (
              <div
                className="pointer-events-none absolute z-10 bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2"
                style={{ left: hoveredState.x + 10, top: hoveredState.y - 45 }}
              >
                <p className="text-xs font-medium text-gray-900">{hoveredState.stateName}</p>
                <p className="text-xs text-gray-600">Patients: {hoveredState.patients.toLocaleString()}</p>
              </div>
            )}

            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                gridTemplateRows: 'repeat(8, minmax(0, 1fr))'
              }}
            >
              {stateTileLayout.map((tile) => {
                const stateData = stateLookup[tile.abbr];
                const isInData = Boolean(stateData);
                const patients = isInData ? stateData.patients : 0;
                const stateName = isInData ? stateData.state : tile.abbr;
                const tileColor = getTileColor(patients, isInData);
                const textClass = isInData && patients / (maxPatients || 1) > 0.55 ? 'text-white' : 'text-gray-700';

                return (
                  <button
                    key={tile.abbr}
                    type="button"
                    className={`h-10 rounded border border-white/60 text-[11px] font-semibold transition-all hover:scale-105 ${textClass}`}
                    style={{
                      gridColumn: tile.col + 1,
                      gridRow: tile.row + 1,
                      backgroundColor: tileColor
                    }}
                    onMouseEnter={(event) => {
                      const bounds = event.currentTarget.parentElement.getBoundingClientRect();
                      setHoveredState({
                        abbreviation: tile.abbr,
                        stateName,
                        patients,
                        x: event.clientX - bounds.left,
                        y: event.clientY - bounds.top
                      });
                    }}
                    onMouseMove={(event) => {
                      const bounds = event.currentTarget.parentElement.getBoundingClientRect();
                      setHoveredState((prev) => (
                        prev
                          ? { ...prev, x: event.clientX - bounds.left, y: event.clientY - bounds.top }
                          : prev
                      ));
                    }}
                    onMouseLeave={() => setHoveredState(null)}
                    aria-label={`${stateName}: ${patients.toLocaleString()} patients`}
                  >
                    {tile.abbr}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <div
                className="h-3 rounded-full"
                style={{ background: 'linear-gradient(90deg, #EFF6FF 0%, #1E40AF 100%)' }}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-gray-600">
                <span>0 patients</span>
                <span>{maxPatients.toLocaleString()} patients</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-gray-600">
                <span className="inline-block h-3 w-3 rounded" style={{ backgroundColor: '#F3F4F6' }} />
                <span>No data available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Prescription Trend Line Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            PGx-Informed Prescriptions Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart
              data={prescriptionTrend}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="label" 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <YAxis 
                tick={{ fontSize: 12, fill: '#6B7280' }}
                axisLine={{ stroke: '#E5E7EB' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="prescriptions" 
                stroke="#2E75B6" 
                strokeWidth={2}
                dot={{ fill: '#2E75B6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: '#2E75B6' }}
                name="Prescriptions"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
