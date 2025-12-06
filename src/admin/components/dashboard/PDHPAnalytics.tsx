import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardApi } from '../../services/api';

export default function PDHPAnalytics() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: () => dashboardApi.getStats(),
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-64 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  // Mock data for sparkline
  const sparklineData = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    pd: 60 + Math.random() * 5,
    hp: 24 + Math.random() * 2,
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#0F172A] mb-1">PD & HP Analytics</h3>
        <p className="text-sm text-gray-600">Average measurements</p>
      </div>
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-600 mb-1">Average PD</p>
          <p className="text-2xl font-bold text-[#1D4ED8]">{data?.averagePD || 0} mm</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 mb-1">Average HP</p>
          <p className="text-2xl font-bold text-[#1D4ED8]">25.0 mm</p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={150}>
        <LineChart data={sparklineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="month" stroke="#6B7280" fontSize={10} />
          <YAxis stroke="#6B7280" fontSize={10} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Line
            type="monotone"
            dataKey="pd"
            stroke="#1D4ED8"
            strokeWidth={2}
            dot={false}
            name="PD (mm)"
          />
          <Line
            type="monotone"
            dataKey="hp"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={false}
            name="HP (mm)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

