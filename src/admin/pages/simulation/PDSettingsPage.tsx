import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import EmptyState from '../../components/common/EmptyState';
import { simulationApi } from '../../services/api';

export default function PDSettingsPage() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['simulationSettings'],
    queryFn: () => simulationApi.getSettings(),
  });

  const [formData, setFormData] = useState({
    defaultMono: settings?.pd.defaultMono || 32,
    defaultBino: settings?.pd.defaultBino || 64,
    defaultNear: settings?.pd.defaultNear || 60,
    defaultFar: settings?.pd.defaultFar || 64,
    errorMargin: settings?.pd.errorMargin || 2,
  });

  if (isLoading) {
    return <div className="text-center py-12">Loading settings...</div>;
  }

  return (
    <div>
      <PageHeader
        title="PD (Pupillary Distance) Settings"
        description="Configure default PD values and rules for simulations"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Default Values Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Default PD Values</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Mono PD (mm)</label>
              <input
                type="number"
                value={formData.defaultMono}
                onChange={(e) => setFormData({ ...formData, defaultMono: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Bino PD (mm)</label>
              <input
                type="number"
                value={formData.defaultBino}
                onChange={(e) => setFormData({ ...formData, defaultBino: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Near PD (mm)</label>
              <input
                type="number"
                value={formData.defaultNear}
                onChange={(e) => setFormData({ ...formData, defaultNear: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Far PD (mm)</label>
              <input
                type="number"
                value={formData.defaultFar}
                onChange={(e) => setFormData({ ...formData, defaultFar: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Error Margin (mm)</label>
              <input
                type="number"
                step="0.1"
                value={formData.errorMargin}
                onChange={(e) => setFormData({ ...formData, errorMargin: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Rules & Formula Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">PD Rules & Formula</h2>
          <div className="space-y-4">
            <div className="bg-[#EFF6FF] rounded-lg p-4">
              <h3 className="font-semibold text-[#1D4ED8] mb-2">Near vs Far PD Rule</h3>
              <p className="text-sm text-gray-700">
                Near PD is typically 2-4mm less than Far PD. This accounts for the convergence of eyes when viewing close objects.
              </p>
              <p className="text-sm text-gray-600 mt-2">
                Formula: Near PD = Far PD - 2 to 4mm
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Min/Max Values</h3>
              <div className="space-y-2 text-sm">
                <div>Minimum PD: 50mm</div>
                <div>Maximum PD: 75mm</div>
                <div>Typical Range: 58-68mm</div>
              </div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-900 mb-2">Important Notes</h3>
              <ul className="text-sm text-yellow-800 space-y-1 list-disc list-inside">
                <li>Mono PD is measured from center of nose to center of pupil</li>
                <li>Bino PD is the sum of both mono PDs</li>
                <li>Always validate PD measurements before processing orders</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button className="px-6 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
          Save Settings
        </button>
      </div>
    </div>
  );
}

