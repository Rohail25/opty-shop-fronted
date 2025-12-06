import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import { simulationApi } from '../../services/api';

export default function ARSettingsPage() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['simulationSettings'],
    queryFn: () => simulationApi.getSettings(),
  });

  const [intensity, setIntensity] = useState(0.5);

  if (isLoading) {
    return <div className="text-center py-12">Loading settings...</div>;
  }

  return (
    <div>
      <PageHeader
        title="AR (Anti-Reflective) Simulation Settings"
        description="Configure AR coating reflection colors and intensity"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Reflection Colors</h2>
          <div className="space-y-3">
            {settings?.ar.reflectionColors.map((color, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div
                  className="w-12 h-12 rounded border border-gray-300"
                  style={{ backgroundColor: color }}
                />
                <div>
                  <div className="font-medium text-gray-900">Color {index + 1}</div>
                  <div className="text-sm text-gray-500 font-mono">{color}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Intensity Presets</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Intensity: {(intensity * 100).toFixed(0)}%
              </label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={intensity}
                onChange={(e) => setIntensity(parseFloat(e.target.value))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available Presets</label>
              <div className="space-y-2">
                {settings?.ar.intensityPresets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setIntensity(preset)}
                    className="w-full px-4 py-2 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Preset {index + 1}: {(preset * 100).toFixed(0)}%
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Blend Modes</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent">
                {settings?.ar.blendModes.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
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

