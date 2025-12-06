import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import EmptyState from '../../components/common/EmptyState';

interface FrameType {
  id: string;
  name: string;
  description: string;
}

export default function FrameTypesPage() {
  const [frameTypes, setFrameTypes] = useState<FrameType[]>([
    { id: '1', name: 'Aviator', description: 'Classic aviator style frames' },
    { id: '2', name: 'Round', description: 'Circular frame design' },
    { id: '3', name: 'Square', description: 'Square-shaped frames' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleAdd = () => {
    if (formData.name) {
      setFrameTypes([...frameTypes, { id: Date.now().toString(), ...formData }]);
      setFormData({ name: '', description: '' });
      setShowForm(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Frame Type Name' },
    { key: 'description', header: 'Description' },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: FrameType) => (
        <div className="flex space-x-2">
          <button className="text-[#1D4ED8] hover:underline text-sm">Edit</button>
          <button className="text-red-600 hover:underline text-sm">Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Frame Types"
        description="Manage frame type categories"
        action={
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
          >
            {showForm ? 'Cancel' : 'Add New'}
          </button>
        }
      />

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Add Frame Type</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
            >
              Add Frame Type
            </button>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={frameTypes}
        keyExtractor={(item) => item.id}
        emptyMessage="No frame types. Add your first one!"
      />
    </div>
  );
}

