import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';

export default function ContactLensModulePage() {
  const [formData, setFormData] = useState({
    glassesPower: '',
    vertexDistance: '12',
    conversionMethod: 'standard',
  });

  return (
    <div>
      <PageHeader
        title="Contact Lens Tools"
        description="Glasses to contact lens conversion and recommendations"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Calculator */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Glasses → Contact Lens Conversion</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Glasses Power (D)</label>
              <input
                type="number"
                step="0.25"
                value={formData.glassesPower}
                onChange={(e) => setFormData({ ...formData, glassesPower: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                placeholder="e.g., -2.50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vertex Distance (mm)</label>
              <input
                type="number"
                value={formData.vertexDistance}
                onChange={(e) => setFormData({ ...formData, vertexDistance: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Default: 12mm</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Conversion Method</label>
              <select
                value={formData.conversionMethod}
                onChange={(e) => setFormData({ ...formData, conversionMethod: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              >
                <option value="standard">Standard Formula</option>
                <option value="advanced">Advanced Calculation</option>
              </select>
            </div>
            <div className="bg-[#EFF6FF] rounded-lg p-4">
              <div className="text-sm font-semibold text-[#1D4ED8] mb-1">Recommended Contact Lens Power</div>
              <div className="text-2xl font-bold text-[#0F172A]">
                {formData.glassesPower ? `${parseFloat(formData.glassesPower) > 0 ? '+' : ''}${(parseFloat(formData.glassesPower) * 0.95).toFixed(2)}D` : '--'}
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Conversion Rules</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vertex Distance Formula</label>
              <div className="bg-gray-50 rounded-lg p-3 font-mono text-sm">
                CL Power = Glasses Power / (1 - (Vertex Distance × Glasses Power / 1000))
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Power Limits</label>
              <div className="space-y-2 text-sm">
                <div>Minimum: -20.00D</div>
                <div>Maximum: +20.00D</div>
                <div>Increment: 0.25D</div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Suggested Lens Ranges</label>
              <div className="space-y-2 text-sm text-gray-600">
                <div>• Daily: -12.00D to +12.00D</div>
                <div>• Extended Wear: -10.00D to +10.00D</div>
                <div>• Toric: Available for astigmatism</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

