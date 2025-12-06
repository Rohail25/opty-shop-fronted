import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';

interface ConfigOption {
  id: string;
  name: string;
  category: string;
}

export default function GlassesConfiguratorSettingsPage() {
  const [frameStyles] = useState<ConfigOption[]>([
    { id: '1', name: 'Aviator', category: 'Frame Style' },
    { id: '2', name: 'Round', category: 'Frame Style' },
    { id: '3', name: 'Square', category: 'Frame Style' },
  ]);

  const [colorSets] = useState<ConfigOption[]>([
    { id: '1', name: 'Classic Black', category: 'Color Set' },
    { id: '2', name: 'Tortoise Brown', category: 'Color Set' },
    { id: '3', name: 'Navy Blue', category: 'Color Set' },
  ]);

  const [coatings] = useState<ConfigOption[]>([
    { id: '1', name: 'Blue Light Filter', category: 'Coating' },
    { id: '2', name: 'UV Protection', category: 'Coating' },
    { id: '3', name: 'AR Coating', category: 'Coating' },
    { id: '4', name: 'Photochromic', category: 'Coating' },
  ]);

  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'category', header: 'Category' },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex space-x-2">
          <button className="text-[#1D4ED8] hover:underline text-sm">Edit</button>
          <button className="text-red-600 hover:underline text-sm">Remove</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Glasses Configurator Settings"
        description="Manage available customization options for build-your-own-glasses"
      />

      <div className="space-y-6">
        {/* Frame Styles */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#0F172A]">Available Frame Styles</h2>
            <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium text-sm">
              Add Option
            </button>
          </div>
          <DataTable
            columns={columns}
            data={frameStyles}
            keyExtractor={(item) => item.id}
            emptyMessage="No frame styles configured"
          />
        </div>

        {/* Default Color Sets */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#0F172A]">Default Color Sets</h2>
            <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium text-sm">
              Add Option
            </button>
          </div>
          <DataTable
            columns={columns}
            data={colorSets}
            keyExtractor={(item) => item.id}
            emptyMessage="No color sets configured"
          />
        </div>

        {/* Available Coatings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#0F172A]">Available Coatings</h2>
            <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium text-sm">
              Add Option
            </button>
          </div>
          <DataTable
            columns={columns}
            data={coatings}
            keyExtractor={(item) => item.id}
            emptyMessage="No coatings configured"
          />
        </div>
      </div>
    </div>
  );
}

