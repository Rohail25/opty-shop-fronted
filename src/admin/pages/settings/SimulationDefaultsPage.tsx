import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import { simulationApi } from '../../services/api';

export default function SimulationDefaultsPage() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['simulationSettings'],
    queryFn: () => simulationApi.getSettings(),
  });

  if (isLoading) {
    return <div className="text-center py-12">Loading settings...</div>;
  }

  return (
    <div>
      <PageHeader
        title="Simulation Defaults"
        description="High-level global defaults applied to all simulators"
      />

      <div className="space-y-6">
        {/* Default Values */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Default Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default Index</label>
              <input
                type="number"
                step="0.1"
                defaultValue="1.6"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default AR Strength</label>
              <input
                type="number"
                step="0.1"
                defaultValue="0.5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Default PD Margin (mm)</label>
              <input
                type="number"
                step="0.1"
                defaultValue={settings?.pd.errorMargin || 2}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Preview Config Summary */}
        <div className="bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] rounded-xl shadow-sm p-6 text-white">
          <h2 className="text-xl font-semibold mb-4">Configuration Summary</h2>
          <div className="bg-white/10 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Default PD (Bino):</span>
              <span className="font-semibold">{settings?.pd.defaultBino}mm</span>
            </div>
            <div className="flex justify-between">
              <span>Default HP:</span>
              <span className="font-semibold">{settings?.hp.default}mm</span>
            </div>
            <div className="flex justify-between">
              <span>Default Index:</span>
              <span className="font-semibold">1.6</span>
            </div>
            <div className="flex justify-between">
              <span>AR Intensity:</span>
              <span className="font-semibold">50%</span>
            </div>
            <div className="flex justify-between">
              <span>PD Error Margin:</span>
              <span className="font-semibold">{settings?.pd.errorMargin}mm</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="px-6 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
            Save Defaults
          </button>
        </div>
      </div>
    </div>
  );
}

