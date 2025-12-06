import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import { simulationApi } from '../../services/api';

export default function PhotochromicSettingsPage() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['simulationSettings'],
    queryFn: () => simulationApi.getSettings(),
  });

  const [presets, setPresets] = useState([
    { name: 'Indoor', intensity: 10 },
    { name: 'Cloudy', intensity: 30 },
    { name: 'Bright Sun', intensity: 90 },
  ]);

  if (isLoading) {
    return <div className="text-center py-12">Loading settings...</div>;
  }

  return (
    <div>
      <PageHeader
        title="Photochromic Simulation Settings"
        description="Configure photochromic lens behavior and darkening levels"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Darkening Levels</h2>
          <div className="space-y-4">
            {presets.map((preset, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">{preset.name}</label>
                  <span className="text-sm text-gray-600">{preset.intensity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={preset.intensity}
                  onChange={(e) => {
                    const newPresets = [...presets];
                    newPresets[index].intensity = parseInt(e.target.value);
                    setPresets(newPresets);
                  }}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Color Transitions</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Colors</label>
              <div className="flex flex-wrap gap-2">
                {settings?.photochromic.colorTransitions.map((color, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-100 rounded-full text-sm capitalize"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Behavior Curves</label>
              <div className="space-y-2">
                {settings?.photochromic.behaviorCurves.map((curve, index) => (
                  <div key={index} className="text-sm text-gray-600">
                    Curve {index + 1}: {curve}x
                  </div>
                ))}
              </div>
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

