import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';

interface Color {
  id: string;
  name: string;
  hexCode: string;
}

export default function ColorsPage() {
  const [colors, setColors] = useState<Color[]>([
    { id: '1', name: 'Black', hexCode: '#000000' },
    { id: '2', name: 'Brown', hexCode: '#8B4513' },
    { id: '3', name: 'Blue', hexCode: '#1D4ED8' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', hexCode: '#000000' });

  const handleAdd = () => {
    if (formData.name) {
      setColors([...colors, { id: Date.now().toString(), ...formData }]);
      setFormData({ name: '', hexCode: '#000000' });
      setShowForm(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Color Name' },
    {
      key: 'hexCode',
      header: 'Color',
      render: (item: Color) => (
        <div className="flex items-center space-x-2">
          <div
            className="w-8 h-8 rounded border border-gray-300"
            style={{ backgroundColor: item.hexCode }}
          />
          <span className="text-sm font-mono">{item.hexCode}</span>
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: Color) => (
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
        title="Colors"
        description="Manage product colors"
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
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Add Color</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Hex Code *</label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  value={formData.hexCode}
                  onChange={(e) => setFormData({ ...formData, hexCode: e.target.value })}
                  className="w-16 h-10 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  value={formData.hexCode}
                  onChange={(e) => setFormData({ ...formData, hexCode: e.target.value })}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent font-mono"
                  placeholder="#000000"
                />
              </div>
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
            >
              Add Color
            </button>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={colors}
        keyExtractor={(item) => item.id}
        emptyMessage="No colors. Add your first one!"
      />
    </div>
  );
}

