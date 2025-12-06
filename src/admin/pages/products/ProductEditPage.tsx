import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import { ADMIN_ROUTES } from '../../utils/constants';

export default function ProductEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // TODO: Fetch product data by ID

  return (
    <div>
      <PageHeader
        title="Edit Product"
        description={`Editing product: ${id}`}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <p className="text-gray-600">Product edit form will be implemented here.</p>
        <p className="text-sm text-gray-500 mt-2">This page will have the same structure as Create Product page, but pre-filled with existing data.</p>
        
        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={() => navigate(ADMIN_ROUTES.products)}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 bg-[#1D4ED8] text-white rounded-lg hover:bg-[#1e40af] transition-colors font-medium"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

