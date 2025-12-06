import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { dashboardApi } from '../../services/api';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/formatters';
import { ADMIN_ROUTES } from '../../utils/constants';

export default function LatestOrders() {
  const { data, isLoading } = useQuery({
    queryKey: ['latestOrders'],
    queryFn: () => dashboardApi.getLatestOrders(10),
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#0F172A] mb-1">Latest Orders</h3>
          <p className="text-sm text-gray-600">Recent order activity</p>
        </div>
        <Link
          to={ADMIN_ROUTES.orders}
          className="text-sm text-[#1D4ED8] hover:underline font-medium"
        >
          View all
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Order ID</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Type</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-3 px-4">
                  <Link
                    to={ADMIN_ROUTES.orderDetail.replace(':id', order.id)}
                    className="text-sm font-medium text-[#1D4ED8] hover:underline"
                  >
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="py-3 px-4 text-sm text-gray-900">{order.customerName}</td>
                <td className="py-3 px-4 text-sm text-gray-600 capitalize">{order.orderType}</td>
                <td className="py-3 px-4 text-sm font-semibold text-[#0F172A]">{formatCurrency(order.amount)}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-sm text-gray-600">{formatDate(order.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

