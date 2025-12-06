import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';

export default function VirtualTryOnSettingsPage() {
  const [settings, setSettings] = useState({
    enable2D: true,
    enable3D: true,
    landmarkOffsetX: 0,
    landmarkOffsetY: 0,
    eyeAlignment: 0,
    noseBridgeAlignment: 0,
  });

  return (
    <div>
      <PageHeader
        title="Virtual Try-On Settings"
        description="Configure 3D try-on and face alignment parameters"
      />

      <div className="space-y-6">
        {/* Toggles */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Enable Features</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">Enable 2D Try-On</div>
                <div className="text-sm text-gray-500">Allow users to try frames using 2D image overlay</div>
              </div>
              <input
                type="checkbox"
                checked={settings.enable2D}
                onChange={(e) => setSettings({ ...settings, enable2D: e.target.checked })}
                className="w-5 h-5 text-[#1D4ED8] rounded focus:ring-[#1D4ED8]"
              />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <div className="font-medium text-gray-900">Enable 3D Try-On</div>
                <div className="text-sm text-gray-500">Allow users to try frames using 3D models (Three.js)</div>
              </div>
              <input
                type="checkbox"
                checked={settings.enable3D}
                onChange={(e) => setSettings({ ...settings, enable3D: e.target.checked })}
                className="w-5 h-5 text-[#1D4ED8] rounded focus:ring-[#1D4ED8]"
              />
            </label>
          </div>
        </div>

        {/* Face Landmarks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Face Landmark Offsets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">X Offset (px)</label>
              <input
                type="number"
                value={settings.landmarkOffsetX}
                onChange={(e) => setSettings({ ...settings, landmarkOffsetX: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Y Offset (px)</label>
              <input
                type="number"
                value={settings.landmarkOffsetY}
                onChange={(e) => setSettings({ ...settings, landmarkOffsetY: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Alignment Parameters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Alignment Parameters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Eye Alignment</label>
              <input
                type="number"
                step="0.1"
                value={settings.eyeAlignment}
                onChange={(e) => setSettings({ ...settings, eyeAlignment: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nose Bridge Alignment</label>
              <input
                type="number"
                step="0.1"
                value={settings.noseBridgeAlignment}
                onChange={(e) => setSettings({ ...settings, noseBridgeAlignment: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* 3D Model Upload */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">3D Frame Models</h2>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p className="mt-2 text-sm text-gray-600">Upload 3D frame models (.glb/.gltf)</p>
            <p className="text-xs text-gray-500">Supports GLB and GLTF formats</p>
          </div>
        </div>

        {/* Integration Notes */}
        <div className="bg-[#EFF6FF] rounded-xl border border-[#1D4ED8] p-6">
          <h3 className="font-semibold text-[#1D4ED8] mb-2">Integration Notes</h3>
          <div className="text-sm text-gray-700 space-y-2">
            <p>• This system integrates with MediaPipe Face Mesh for face landmark detection</p>
            <p>• Three.js is used for 3D frame rendering and positioning</p>
            <p>• Face mesh alignment is calculated automatically based on detected landmarks</p>
            <p>• Adjust offsets only if frames appear misaligned during try-on</p>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="px-6 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

