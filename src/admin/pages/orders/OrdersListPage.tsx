import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import PageHeader from '../../components/common/PageHeader';
import FilterBar from '../../components/common/FilterBar';
import DataTable from '../../components/common/DataTable';
import { dashboardApi } from '../../services/api';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/formatters';
import { ADMIN_ROUTES } from '../../utils/constants';
import type { Order } from '../../types';

export default function OrdersListPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: () => dashboardApi.getLatestOrders(50),
  });

  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      key: 'orderNumber',
      header: 'Order ID',
      render: (order: Order) => (
        <Link
          to={ADMIN_ROUTES.orderDetail.replace(':id', order.id)}
          className="text-[#1D4ED8] hover:underline font-medium"
        >
          {order.orderNumber}
        </Link>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer Name',
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (order: Order) => formatCurrency(order.amount),
    },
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
      header: 'Created At',
      render: (order: Order) => formatDate(order.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (order: Order) => (
        <Link
          to={ADMIN_ROUTES.orderDetail.replace(':id', order.id)}
          className="inline-flex items-center px-3 py-1.5 bg-[#1D4ED8] text-white text-sm font-medium rounded-lg hover:bg-[#1e40af] transition-colors"
        >
          <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          View
        </Link>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Orders"
        description="View and manage all orders"
      />

      <FilterBar
        searchPlaceholder="Search by order ID or customer name..."
        searchValue={search}
        onSearchChange={setSearch}
        filters={
          <>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              placeholder="Start date"
            />
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
              placeholder="End date"
            />
          </>
        }
      />

      {isLoading ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <p className="text-gray-500">Loading orders...</p>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={filteredOrders}
          keyExtractor={(order) => order.id}
          emptyMessage="No orders found"
        />
      )}
    </div>
  );
}

