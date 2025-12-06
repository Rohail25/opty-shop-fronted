import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

export default function TopFrames() {
  const { data, isLoading } = useQuery({
    queryKey: ['topFrames'],
    queryFn: () => dashboardApi.getTopFrames(),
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
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#0F172A] mb-1">Top Selling Frames</h3>
        <p className="text-sm text-gray-600">Best performing products</p>
      </div>
      <div className="space-y-4">
        {data?.map((frame, index) => (
          <div key={frame.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-xs">#{index + 1}</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-[#0F172A] truncate">{frame.name}</h4>
              <p className="text-sm text-gray-600">{frame.salesCount} sales</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-[#1D4ED8]">{formatCurrency(frame.revenue)}</p>
              <p className="text-xs text-gray-500">Revenue</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

