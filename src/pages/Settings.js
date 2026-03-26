import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  Link2, 
  Bell, 
  Shield,
  ChevronRight 
} from 'lucide-react';

const settingsSections = [
  {
    id: 'organisation',
    title: 'Organisation Profile',
    description: 'Manage your organisation details, branding, and regional settings',
    icon: Building2
  },
  {
    id: 'users',
    title: 'User Management',
    description: 'Add or remove users, assign roles, and manage access permissions',
    icon: Users
  },
  {
    id: 'integrations',
    title: 'API Integrations',
    description: 'Configure connections to EHR, Lab Systems, and CTMS platforms',
    icon: Link2
  },
  {
    id: 'notifications',
    title: 'Notification Preferences',
    description: 'Customise alert thresholds, email notifications, and digest settings',
    icon: Bell
  },
  {
    id: 'compliance',
    title: 'Data Governance & Compliance',
    description: 'Audit logs, data retention policies, and HIPAA/GDPR compliance controls',
    icon: Shield
  }
];

export default function Settings() {
  const [expandedSection, setExpandedSection] = useState('integrations');

  const integrationConnections = [
    {
      id: 'epic',
      name: 'Epic EHR',
      status: 'Connected',
      statusClasses: 'bg-green-100 text-green-700',
      lastSync: 'Last sync: 2 hours ago'
    },
    {
      id: 'cerner',
      name: 'Cerner Lab Systems',
      status: 'Connected',
      statusClasses: 'bg-green-100 text-green-700',
      lastSync: 'Last sync: 4 hours ago'
    },
    {
      id: 'veeva',
      name: 'Veeva CTMS',
      status: 'Pending Setup',
      statusClasses: 'bg-amber-100 text-amber-700',
      lastSync: null
    }
  ];

  return (
    <div className="max-w-4xl">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Platform Settings</h1>
        <p className="text-sm text-gray-500 mt-1">
          Configure your PGx Intelligence Platform preferences and integrations
        </p>
      </div>

      {/* Settings Card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-gray-200">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            
            return (
              <div key={section.id}>
                <button
                  className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedSection((prev) => (prev === section.id ? null : section.id))}
                >
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900">{section.title}</h3>
                    <p className="text-sm text-gray-500 mt-0.5 truncate">{section.description}</p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                      expandedSection === section.id ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {section.id === 'integrations' && expandedSection === 'integrations' && (
                  <div className="px-5 pb-5">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">Connected Data Sources</h4>
                        <p className="text-xs text-gray-500 mt-1">
                          Monitor EHR and trial data synchronization across integrated systems
                        </p>
                      </div>

                      <div className="space-y-3">
                        {integrationConnections.map((connection) => (
                          <div
                            key={connection.id}
                            className="bg-white rounded-lg border border-gray-200 p-3 flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="text-sm font-medium text-gray-900">{connection.name}</p>
                                <span
                                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${connection.statusClasses}`}
                                >
                                  {connection.status}
                                </span>
                              </div>
                              {connection.lastSync && (
                                <p className="text-xs text-gray-500 mt-1">{connection.lastSync}</p>
                              )}
                            </div>

                            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0">
                              Configure
                            </button>
                          </div>
                        ))}
                      </div>

                      <button className="w-full px-4 py-2 border border-dashed border-[#2E75B6] text-[#2E75B6] text-sm font-medium rounded-lg hover:bg-blue-50 transition-colors">
                        + Add New Connection
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900">Need Help?</h4>
        <p className="text-sm text-blue-700 mt-1">
          Contact your system administrator or reach out to our support team at{' '}
          <a href="mailto:support@pgxplatform.com" className="underline">
            support@pgxplatform.com
          </a>
        </p>
      </div>
    </div>
  );
}
