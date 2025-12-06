import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/formatters';
import type { Order } from '../../types';

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();

  // TODO: Fetch order data by ID
  const order: Partial<Order> = {
    id: id || '',
    orderNumber: `ORD-${id}`,
    customerName: 'John Doe',
    amount: 299.99,
    status: 'pending',
    orderType: 'eyeglasses',
    createdAt: new Date().toISOString(),
  };

  return (
    <div>
      <PageHeader
        title={`Order ${order.orderNumber}`}
        description="View order details and manage customization"
      />

      <div className="space-y-6">
        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Order Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Order Number</div>
              <div className="font-semibold text-[#0F172A]">{order.orderNumber}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Customer</div>
              <div className="font-semibold text-[#0F172A]">{order.customerName}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Order Type</div>
              <div className="font-semibold text-[#0F172A] capitalize">{order.orderType}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Amount</div>
              <div className="font-semibold text-[#1D4ED8]">{formatCurrency(order.amount || 0)}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Status</div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status || 'pending')}`}>
                {order.status}
              </span>
            </div>
            <div>
              <div className="text-sm text-gray-600">Created At</div>
              <div className="font-semibold text-[#0F172A]">{formatDate(order.createdAt || '')}</div>
            </div>
          </div>
        </div>

        {/* Prescription Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Prescription Details</h2>
          <div className="text-gray-600">
            <p>Prescription information will be displayed here when available.</p>
            <p className="text-sm mt-2">PD: 64mm | HP: 25mm</p>
            <p className="text-sm">Sph: -2.50D | Cyl: -0.50D | Axis: 180°</p>
          </div>
        </div>

        {/* Lens Customization */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Lens Customization</h2>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-600">Lens Type</div>
              <div className="font-medium">Blue Light Lens</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Treatment</div>
              <div className="font-medium">AR Coating</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Status</div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Pending Approval
              </span>
            </div>
          </div>
          <div className="mt-6 flex space-x-4">
            <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
              Approve Customization
            </button>
            <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
              Reject Customization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

