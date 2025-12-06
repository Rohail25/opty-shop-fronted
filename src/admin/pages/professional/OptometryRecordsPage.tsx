import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import { formatDate, getStatusColor } from '../../utils/formatters';
import type { OptometryRecord } from '../../types';

export default function OptometryRecordsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<OptometryRecord | null>(null);

  // Mock data
  const records: OptometryRecord[] = [
    {
      id: '1',
      userId: 'user1',
      patientName: 'John Doe',
      pd: { mono: 32, bino: 64, near: 60, far: 64 },
      hp: 25,
      spherical: -2.5,
      cylindrical: -0.5,
      axis: 180,
      status: 'approved',
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId: 'user2',
      patientName: 'Jane Smith',
      pd: { mono: 31, bino: 62 },
      hp: 24,
      spherical: -1.75,
      status: 'pending',
      createdAt: new Date().toISOString(),
    },
  ];

  const filteredRecords = records.filter((record) => {
    const matchesSearch = record.patientName.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'patientName',
      header: 'Patient Name',
    },
    {
      key: 'pd',
      header: 'PD',
      render: (record: OptometryRecord) => (
        <span className="text-sm">
          {record.pd?.bino ? `${record.pd.bino}mm` : record.pd?.mono ? `${record.pd.mono}mm (mono)` : 'N/A'}
        </span>
      ),
    },
    {
      key: 'hp',
      header: 'HP',
      render: (record: OptometryRecord) => (
        <span className="text-sm">{record.hp ? `${record.hp}mm` : 'N/A'}</span>
      ),
    },
    {
      key: 'prescription',
      header: 'Sph/Cyl/Axis',
      render: (record: OptometryRecord) => (
        <span className="text-sm">
          {record.spherical ? `${record.spherical}D` : ''}
          {record.cylindrical ? ` / ${record.cylindrical}D` : ''}
          {record.axis ? ` / ${record.axis}°` : ''}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (record: OptometryRecord) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
          {record.status}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (record: OptometryRecord) => (
        <button
          onClick={() => setSelectedRecord(record)}
          className="inline-flex items-center px-3 py-1.5 bg-[#1D4ED8] text-white text-sm font-medium rounded-lg hover:bg-[#1e40af] transition-colors"
        >
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          View Details
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Optometry Records"
        description="Manage digital optometric records"
      />

      <FilterBar
        searchPlaceholder="Search by patient name..."
        searchValue={search}
        onSearchChange={setSearch}
        filters={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        }
      />

      <DataTable
        columns={columns}
        data={filteredRecords}
        keyExtractor={(record) => record.id}
        emptyMessage="No optometry records found"
      />

      {/* Record Details Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-[#0F172A]">Optometry Record Details</h2>
              <button
                onClick={() => setSelectedRecord(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Patient Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-600">Patient Name</div>
                    <div className="font-medium text-[#0F172A]">{selectedRecord.patientName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Status</div>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedRecord.status)}`}>
                      {selectedRecord.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0F172A] mb-4">PD Measurements</h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedRecord.pd?.mono && (
                    <div>
                      <div className="text-sm text-gray-600">Mono PD</div>
                      <div className="font-medium text-[#0F172A]">{selectedRecord.pd.mono}mm</div>
                    </div>
                  )}
                  {selectedRecord.pd?.bino && (
                    <div>
                      <div className="text-sm text-gray-600">Bino PD</div>
                      <div className="font-medium text-[#0F172A]">{selectedRecord.pd.bino}mm</div>
                    </div>
                  )}
                  {selectedRecord.pd?.near && (
                    <div>
                      <div className="text-sm text-gray-600">Near PD</div>
                      <div className="font-medium text-[#0F172A]">{selectedRecord.pd.near}mm</div>
                    </div>
                  )}
                  {selectedRecord.pd?.far && (
                    <div>
                      <div className="text-sm text-gray-600">Far PD</div>
                      <div className="font-medium text-[#0F172A]">{selectedRecord.pd.far}mm</div>
                    </div>
                  )}
                </div>
              </div>

              {selectedRecord.hp && (
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-4">HP Measurement</h3>
                  <div className="text-2xl font-bold text-[#1D4ED8]">{selectedRecord.hp}mm</div>
                </div>
              )}

              {(selectedRecord.spherical || selectedRecord.cylindrical || selectedRecord.axis) && (
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Prescription</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedRecord.spherical && (
                      <div>
                        <div className="text-sm text-gray-600">Spherical</div>
                        <div className="font-medium text-[#0F172A]">{selectedRecord.spherical}D</div>
                      </div>
                    )}
                    {selectedRecord.cylindrical && (
                      <div>
                        <div className="text-sm text-gray-600">Cylindrical</div>
                        <div className="font-medium text-[#0F172A]">{selectedRecord.cylindrical}D</div>
                      </div>
                    )}
                    {selectedRecord.axis && (
                      <div>
                        <div className="text-sm text-gray-600">Axis</div>
                        <div className="font-medium text-[#0F172A]">{selectedRecord.axis}°</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedRecord.notes && (
                <div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">Notes</h3>
                  <p className="text-gray-700">{selectedRecord.notes}</p>
                </div>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setSelectedRecord(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
                  Approve Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

