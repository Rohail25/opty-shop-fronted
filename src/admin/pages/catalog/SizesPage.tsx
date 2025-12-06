import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';

interface Size {
  id: string;
  name: string;
  width?: number;
  height?: number;
  bridge?: number;
}

export default function SizesPage() {
  const [sizes, setSizes] = useState<Size[]>([
    { id: '1', name: 'Small', width: 50, height: 40, bridge: 18 },
    { id: '2', name: 'Medium', width: 54, height: 44, bridge: 20 },
    { id: '3', name: 'Large', width: 58, height: 48, bridge: 22 },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', width: '', height: '', bridge: '' });

  const handleAdd = () => {
    if (formData.name) {
      setSizes([...sizes, {
        id: Date.now().toString(),
        name: formData.name,
        width: formData.width ? parseFloat(formData.width) : undefined,
        height: formData.height ? parseFloat(formData.height) : undefined,
        bridge: formData.bridge ? parseFloat(formData.bridge) : undefined,
      }]);
      setFormData({ name: '', width: '', height: '', bridge: '' });
      setShowForm(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Size Name' },
    {
      key: 'dimensions',
      header: 'Dimensions (mm)',
      render: (item: Size) => (
        <span className="text-sm text-gray-600">
          {item.width && item.height ? `${item.width} × ${item.height}` : 'N/A'}
          {item.bridge && ` (Bridge: ${item.bridge})`}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: Size) => (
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
        title="Sizes"
        description="Manage frame sizes"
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
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Add Size</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Width (mm)</label>
              <input
                type="number"
                value={formData.width}
                onChange={(e) => setFormData({ ...formData, width: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Height (mm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bridge (mm)</label>
              <input
                type="number"
                value={formData.bridge}
                onChange={(e) => setFormData({ ...formData, bridge: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
            >
              Add Size
            </button>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={sizes}
        keyExtractor={(item) => item.id}
        emptyMessage="No sizes. Add your first one!"
      />
    </div>
  );
}

