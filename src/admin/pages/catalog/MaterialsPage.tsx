import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';

interface Material {
  id: string;
  name: string;
  properties: string;
}

export default function MaterialsPage() {
  const [materials, setMaterials] = useState<Material[]>([
    { id: '1', name: 'Acetate', properties: 'Lightweight, flexible, hypoallergenic' },
    { id: '2', name: 'Metal', properties: 'Durable, adjustable, classic look' },
    { id: '3', name: 'TR90', properties: 'Ultra-lightweight, flexible, impact-resistant' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', properties: '' });

  const handleAdd = () => {
    if (formData.name) {
      setMaterials([...materials, { id: Date.now().toString(), ...formData }]);
      setFormData({ name: '', properties: '' });
      setShowForm(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Material Name' },
    { key: 'properties', header: 'Properties / Notes' },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: Material) => (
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
        title="Materials"
        description="Manage frame materials"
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
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Add Material</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Properties</label>
              <input
                type="text"
                value={formData.properties}
                onChange={(e) => setFormData({ ...formData, properties: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
            >
              Add Material
            </button>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={materials}
        keyExtractor={(item) => item.id}
        emptyMessage="No materials. Add your first one!"
      />
    </div>
  );
}

