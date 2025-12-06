import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import type { FrameArchive } from '../../types';

export default function FrameArchivePage() {
  const [selectedFrame, setSelectedFrame] = useState<FrameArchive | null>(null);

  // Mock data
  const frames: FrameArchive[] = [
    {
      id: '1',
      name: 'Classic Aviator',
      brand: 'Ray-Ban',
      measurements: { width: 58, height: 58, bridge: 18, temple: 140 },
      images: [],
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Modern Round',
      brand: 'Warby Parker',
      measurements: { width: 50, height: 50, bridge: 20, temple: 145 },
      images: [],
      createdAt: new Date().toISOString(),
    },
  ];

  const columns = [
    {
      key: 'name',
      header: 'Frame Model',
      render: (frame: FrameArchive) => (
        <div>
          <div className="font-medium text-[#0F172A]">{frame.name}</div>
          {frame.brand && <div className="text-xs text-gray-500">{frame.brand}</div>}
        </div>
      ),
    },
    {
      key: 'measurements',
      header: 'Measurements (mm)',
      render: (frame: FrameArchive) => (
        <div className="text-sm text-gray-700">
          <div>Width: {frame.measurements.width} × Height: {frame.measurements.height}</div>
          <div>Bridge: {frame.measurements.bridge} | Temple: {frame.measurements.temple}</div>
        </div>
      ),
    },
    {
      key: 'material',
      header: 'Material',
      render: () => <span className="text-sm text-gray-600">Acetate</span>,
    },
    {
      key: 'calculations',
      header: 'Auto Calculations',
      render: () => (
        <div className="text-xs text-gray-600">
          <div>Lens Height: Auto</div>
          <div>Bridge Alignment: ✓</div>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (frame: FrameArchive) => (
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedFrame(frame)}
            className="inline-flex items-center px-3 py-1.5 bg-[#1D4ED8] text-white text-sm font-medium rounded-lg hover:bg-[#1e40af] transition-colors"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            View
          </button>
          <button
            onClick={() => {
              // TODO: Implement edit functionality
              alert(`Edit frame: ${frame.name}`);
            }}
            className="inline-flex items-center px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Frame Archive"
        description="Store and manage frame measurements and metadata"
        action={
          <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
            Add Frame
          </button>
        }
      />

      <DataTable
        columns={columns}
        data={frames}
        keyExtractor={(frame) => frame.id}
        emptyMessage="No frames in archive. Add your first frame!"
      />

      {/* Frame Details Modal */}
      {selectedFrame && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-[#0F172A]">Frame Details</h2>
              <button
                onClick={() => setSelectedFrame(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Frame Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Frame Name</div>
                    <div className="font-medium text-[#0F172A]">{selectedFrame.name}</div>
                  </div>
                  {selectedFrame.brand && (
                    <div>
                      <div className="text-sm text-gray-600">Brand</div>
                      <div className="font-medium text-[#0F172A]">{selectedFrame.brand}</div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Measurements</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Width</div>
                      <div className="text-xl font-bold text-[#1D4ED8]">{selectedFrame.measurements.width}mm</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Height</div>
                      <div className="text-xl font-bold text-[#1D4ED8]">{selectedFrame.measurements.height}mm</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Bridge</div>
                      <div className="text-xl font-bold text-[#1D4ED8]">{selectedFrame.measurements.bridge}mm</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Temple</div>
                      <div className="text-xl font-bold text-[#1D4ED8]">{selectedFrame.measurements.temple}mm</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Auto Calculations</h3>
                <div className="bg-[#EFF6FF] rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Lens Height (Auto)</span>
                    <span className="font-semibold text-[#1D4ED8]">
                      {Math.round(selectedFrame.measurements.height * 0.8)}mm
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Bridge Alignment</span>
                    <span className="inline-flex items-center text-green-600">
                      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Aligned
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Frame Fit Score</span>
                    <span className="font-semibold text-[#1D4ED8]">95%</span>
                  </div>
                </div>
              </div>

              {selectedFrame.metadata && (
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">Additional Metadata</h3>
                  <pre className="bg-gray-50 rounded-lg p-4 text-xs overflow-x-auto">
                    {JSON.stringify(selectedFrame.metadata, null, 2)}
                  </pre>
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setSelectedFrame(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
                  Edit Frame
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

