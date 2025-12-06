import { useQuery } from '@tanstack/react-query';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { dashboardApi } from '../../services/api';

export default function OrdersChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['orderStatus'],
    queryFn: () => dashboardApi.getOrderStatusData(),
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-80 flex items-center justify-center">
        <div className="text-gray-500">Loading chart...</div>
      </div>
    );
  }

  const chartData = data || [];

  const colors = {
    Pending: '#FCD34D',
    Processing: '#1D4ED8',
    Completed: '#10B981',
    Cancelled: '#EF4444',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#0F172A] mb-1">Orders Overview</h3>
        <p className="text-sm text-gray-600">Order status distribution</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="status" stroke="#6B7280" fontSize={12} />
          <YAxis stroke="#6B7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Bar dataKey="count" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[entry.status as keyof typeof colors] || '#1D4ED8'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex flex-wrap gap-4">
        {chartData.map((item) => (
          <div key={item.status} className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors[item.status as keyof typeof colors] || '#1D4ED8' }}
            />
            <span className="text-sm text-gray-600">{item.status}: {item.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

