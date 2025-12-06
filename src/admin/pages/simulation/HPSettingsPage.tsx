import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import { simulationApi } from '../../services/api';

export default function HPSettingsPage() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['simulationSettings'],
    queryFn: () => simulationApi.getSettings(),
  });

  const [formData, setFormData] = useState({
    default: settings?.hp.default || 25,
    errorMargin: settings?.hp.errorMargin || 1,
  });

  if (isLoading) {
    return <div className="text-center py-12">Loading settings...</div>;
  }

  return (
    <div>
      <PageHeader
        title="HP (Height Position) Settings"
        description="Configure default HP values and measurement rules"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Default HP Values</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default HP (mm)</label>
              <input
                type="number"
                step="0.1"
                value={formData.default}
                onChange={(e) => setFormData({ ...formData, default: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Typical range: 20-30mm</p>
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

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">HP Measurement Guide</h2>
          <div className="space-y-4">
            <div className="bg-[#EFF6FF] rounded-lg p-4">
              <h3 className="font-semibold text-[#1D4ED8] mb-2">What is HP?</h3>
              <p className="text-sm text-gray-700">
                Height Position (HP) is the vertical distance from the bottom of the lens to the center of the pupil. 
                It's crucial for progressive lenses and bifocals.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Measurement Guidelines</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>Measure with patient looking straight ahead</li>
                <li>Use the frame's bottom edge as reference</li>
                <li>Typical HP: 22-28mm for most frames</li>
                <li>Adjust for frame height and patient preference</li>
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

