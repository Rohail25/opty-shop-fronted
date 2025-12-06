import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import { simulationApi } from '../../services/api';

export default function ThicknessRulesPage() {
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
        title="Lens Thickness Calculation Settings"
        description="Configure lens thickness calculation rules and index ranges"
      />

      <div className="space-y-6">
        {/* Formula Card */}
        <div className="bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] rounded-xl shadow-sm p-6 text-white">
          <h2 className="text-xl font-semibold mb-2">Thickness Formula</h2>
          <div className="bg-white/10 rounded-lg p-4 font-mono text-lg">
            EdgeThickness = (FrameDiameter² × LensPower) / (2000 × Index)
          </div>
          <p className="text-sm mt-3 opacity-90">
            This formula calculates the edge thickness of a lens based on frame diameter, lens power, and refractive index.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Index Ranges */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Index Ranges</h2>
            <div className="space-y-3">
              {settings?.thickness.indexRanges.map((range, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="font-semibold text-gray-900 mb-1">{range.label}</div>
                  <div className="text-sm text-gray-600">
                    Index: {range.min} - {range.max}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Power Thresholds */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Power Thresholds</h2>
            <div className="space-y-2">
              {settings?.thickness.powerThresholds.map((threshold, index) => (
                <div key={index} className="text-sm text-gray-700">
                  Threshold {index + 1}: {threshold > 0 ? '+' : ''}{threshold}D
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Thickness Labels */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Thickness Labels</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="font-semibold text-green-900">Thin</div>
              <div className="text-sm text-green-700 mt-1">&lt; {settings?.thickness.labels.thin}mm</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="font-semibold text-yellow-900">Medium</div>
              <div className="text-sm text-yellow-700 mt-1">
                {settings?.thickness.labels.thin} - {settings?.thickness.labels.medium}mm
              </div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="font-semibold text-red-900">Thick</div>
              <div className="text-sm text-red-700 mt-1">&gt; {settings?.thickness.labels.medium}mm</div>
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

