import PageHeader from '../../components/common/PageHeader';
import EmptyState from '../../components/common/EmptyState';

interface BeforeAfterItem {
  id: string;
  beforeImage: string;
  afterImage: string;
  notes: string;
}

export default function BeforeAfterPage() {
  // Mock data
  const items: BeforeAfterItem[] = [
    {
      id: '1',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      notes: 'Blue light lens transformation',
    },
    {
      id: '2',
      beforeImage: '/api/placeholder/300/200',
      afterImage: '/api/placeholder/300/200',
      notes: 'Photochromic lens in sunlight',
    },
  ];

  return (
    <div>
      <PageHeader
        title="Before/After Marketing"
        description="Manage before and after images for marketing campaigns"
        action={
          <button className="px-4 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium">
            Upload New
          </button>
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
          title="No before/after images"
          description="Upload before and after images to showcase lens transformations"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="grid grid-cols-2 gap-0">
                <div className="relative">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <span className="text-xs text-gray-500">Before</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-video bg-gray-200 flex items-center justify-center">
                    <span className="text-xs text-gray-500">After</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-600">{item.notes}</p>
                <div className="mt-3 flex space-x-2">
                  <button className="text-[#1D4ED8] hover:underline text-sm">Edit</button>
                  <button className="text-red-600 hover:underline text-sm">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

