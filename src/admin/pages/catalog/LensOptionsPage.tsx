import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';

interface LensOption {
  id: string;
  name: string;
  label: string;
}

export default function LensOptionsPage() {
  const [lensOptions, setLensOptions] = useState<LensOption[]>([
    { id: '1', name: 'Blue Light Lens', label: 'BL' },
    { id: '2', name: 'Photochromic', label: 'PH' },
    { id: '3', name: 'AR Lens', label: 'AR' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', label: '' });

  const handleAdd = () => {
    if (formData.name) {
      setLensOptions([...lensOptions, { id: Date.now().toString(), ...formData }]);
      setFormData({ name: '', label: '' });
      setShowForm(false);
    }
  };

  const columns = [
    { key: 'name', header: 'Lens Option Name' },
    { key: 'label', header: 'Label (Used in Simulations)' },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: LensOption) => (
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
        title="Lens Options"
        description="Manage lens type options"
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
          <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Add Lens Option</h3>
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Label *</label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                placeholder="e.g., BL, PH, AR"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
            >
              Add Lens Option
            </button>
          </div>
        </div>
      )}

      <DataTable
        columns={columns}
        data={lensOptions}
        keyExtractor={(item) => item.id}
        emptyMessage="No lens options. Add your first one!"
      />
    </div>
  );
}

