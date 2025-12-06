// Custom hook for dashboard data
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '../services/api';

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboardStats'],
    queryFn: () => dashboardApi.getStats(),
  });
}

export function useRevenueData(period: 'daily' | 'weekly' | 'monthly' = 'monthly') {
  return useQuery({
    queryKey: ['revenue', period],
    queryFn: () => dashboardApi.getRevenueData(period),
  });
}

export function useOrderStatusData() {
  return useQuery({
    queryKey: ['orderStatus'],
    queryFn: () => dashboardApi.getOrderStatusData(),
  });
}

export function useLensDistribution() {
  return useQuery({
    queryKey: ['lensDistribution'],
    queryFn: () => dashboardApi.getLensDistribution(),
  });
}

export function useTopFrames() {
  return useQuery({
    queryKey: ['topFrames'],
    queryFn: () => dashboardApi.getTopFrames(),
  });
}

export function useLatestOrders(limit: number = 10) {
  return useQuery({
    queryKey: ['latestOrders', limit],
    queryFn: () => dashboardApi.getLatestOrders(limit),
  });
}

