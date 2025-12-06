import { useParams } from 'react-router-dom';
import PageHeader from '../../components/common/PageHeader';
import DataTable from '../../components/common/DataTable';
import { formatDate, getStatusColor } from '../../utils/formatters';
import type { User, Order, Prescription } from '../../types';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();

  // TODO: Fetch user data by ID
  const user: Partial<User> = {
    id: id || '',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'user',
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  // Mock prescriptions
  const prescriptions: Prescription[] = [
    {
      id: '1',
      userId: id || '',
      pd: { bino: 64 },
      hp: 25,
      spherical: -2.5,
      createdAt: new Date().toISOString(),
    },
  ];

  // Mock orders
  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-1001',
      customerId: id || '',
      customerName: user.name || '',
      orderType: 'eyeglasses',
      amount: 299.99,
      status: 'completed',
      createdAt: new Date().toISOString(),
    },
  ];

  const prescriptionColumns = [
    { key: 'id', header: 'ID' },
    {
      key: 'pd',
      header: 'PD',
      render: (prescription: Prescription) => (
        <span>{prescription.pd?.bino ? `${prescription.pd.bino}mm` : 'N/A'}</span>
      ),
    },
    {
      key: 'hp',
      header: 'HP',
      render: (prescription: Prescription) => (
        <span>{prescription.hp ? `${prescription.hp}mm` : 'N/A'}</span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (prescription: Prescription) => formatDate(prescription.createdAt),
    },
  ];

  const orderColumns = [
    { key: 'orderNumber', header: 'Order ID' },
    { key: 'orderType', header: 'Type' },
    { key: 'amount', header: 'Amount' },
    {
      key: 'status',
      header: 'Status',
      render: (order: Order) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
          {order.status}
        </span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (order: Order) => formatDate(order.createdAt),
    },
  ];

  return (
    <div>
      <PageHeader
        title={user.name || 'User Details'}
        description={`User profile and activity for ${user.email}`}
      />

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Name</div>
              <div className="font-semibold text-[#0F172A]">{user.name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Email</div>
              <div className="font-semibold text-[#0F172A]">{user.email}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Role</div>
              <div className="font-semibold text-[#0F172A] capitalize">{user.role}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Status</div>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status || 'active')}`}>
                {user.status}
              </span>
            </div>
            <div>
              <div className="text-sm text-gray-600">Member Since</div>
              <div className="font-semibold text-[#0F172A]">{formatDate(user.createdAt || '')}</div>
            </div>
          </div>
        </div>

        {/* Prescriptions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Prescriptions</h2>
          <DataTable
            columns={prescriptionColumns}
            data={prescriptions}
            keyExtractor={(prescription) => prescription.id}
            emptyMessage="No prescriptions found"
          />
        </div>

        {/* Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-[#0F172A] mb-4">Orders</h2>
          <DataTable
            columns={orderColumns}
            data={orders}
            keyExtractor={(order) => order.id}
            emptyMessage="No orders found"
          />
        </div>
      </div>
    </div>
  );
}

