// Admin API Service Layer
import type {
  User,
  Order,
  Product,
  DashboardStats,
  RevenueData,
  OrderStatusData,
  LensDistributionData,
  TopFrame,
  Prescription,
  OptometryRecord,
  FrameArchive,
  SimulationSettings,
} from '../types';

// Mock API delay simulation
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Dashboard API
export const dashboardApi = {
  getStats: async (): Promise<DashboardStats> => {
    await delay(500);
    return {
      totalOrders: 1247,
      totalRevenue: 245680,
      averagePD: 62.5,
      topLensTypes: [
        { name: 'Blue Light Lens', count: 456 },
        { name: 'Photochromic', count: 312 },
        { name: 'AR Lens', count: 289 },
      ],
      totalUsers: 892,
      pendingCustomizations: 23,
    };
  },

  getRevenueData: async (period: 'daily' | 'weekly' | 'monthly' = 'monthly'): Promise<RevenueData[]> => {
    await delay(500);
    const data: RevenueData[] = [];
    const count = period === 'daily' ? 30 : period === 'weekly' ? 12 : 12;
    
    for (let i = count - 1; i >= 0; i--) {
      const date = new Date();
      if (period === 'daily') {
        date.setDate(date.getDate() - i);
      } else if (period === 'weekly') {
        date.setDate(date.getDate() - i * 7);
      } else {
        date.setMonth(date.getMonth() - i);
      }
      
      data.push({
        date: date.toISOString().split('T')[0],
        revenue: Math.floor(Math.random() * 50000) + 10000,
      });
    }
    
    return data;
  },

  getOrderStatusData: async (): Promise<OrderStatusData[]> => {
    await delay(300);
    return [
      { status: 'Pending', count: 45 },
      { status: 'Processing', count: 78 },
      { status: 'Completed', count: 1024 },
      { status: 'Cancelled', count: 23 },
    ];
  },

  getLensDistribution: async (): Promise<LensDistributionData[]> => {
    await delay(300);
    return [
      { name: 'Blue Light Lens', value: 456 },
      { name: 'Photochromic', value: 312 },
      { name: 'AR Lens', value: 289 },
      { name: 'High Index Lens', value: 190 },
    ];
  },

  getTopFrames: async (): Promise<TopFrame[]> => {
    await delay(400);
    return [
      {
        id: '1',
        name: 'Classic Aviator',
        image: '/api/placeholder/100/100',
        salesCount: 234,
        revenue: 46800,
      },
      {
        id: '2',
        name: 'Modern Round',
        image: '/api/placeholder/100/100',
        salesCount: 189,
        revenue: 37800,
      },
      {
        id: '3',
        name: 'Bold Square',
        image: '/api/placeholder/100/100',
        salesCount: 156,
        revenue: 31200,
      },
      {
        id: '4',
        name: 'Vintage Cat-Eye',
        image: '/api/placeholder/100/100',
        salesCount: 142,
        revenue: 28400,
      },
    ];
  },

  getLatestOrders: async (limit: number = 10): Promise<Order[]> => {
    await delay(400);
    const orders: Order[] = [];
    const statuses: Order['status'][] = ['pending', 'processing', 'completed', 'cancelled'];
    const types: Order['orderType'][] = ['eyeglasses', 'sunglasses', 'contact-lenses'];
    
    for (let i = 0; i < limit; i++) {
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30));
      
      orders.push({
        id: `ORD-${1000 + i}`,
        orderNumber: `ORD-${1000 + i}`,
        customerId: `USER-${Math.floor(Math.random() * 100)}`,
        customerName: `Customer ${i + 1}`,
        orderType: types[Math.floor(Math.random() * types.length)],
        amount: Math.floor(Math.random() * 500) + 50,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        createdAt: date.toISOString(),
      });
    }
    
    return orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
};

// Products API
export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    await delay(600);
    return [
      {
        id: '1',
        sku: 'EG-001',
        name: 'Classic Aviator Eyeglasses',
        category: 'eyeglasses',
        frameType: { id: '1', name: 'Aviator' },
        material: { id: '1', name: 'Acetate' },
        lensTypes: [{ id: '1', name: 'Blue Light Lens' }],
        colors: [{ id: '1', name: 'Black', hexCode: '#000000' }],
        sizes: [{ id: '1', name: 'Medium', width: 54, height: 44, bridge: 20 }],
        treatments: [{ id: '1', name: 'Blue Light' }],
        price: 149.99,
        images: ['/api/placeholder/400/300'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '2',
        sku: 'SG-001',
        name: 'Modern Round Sunglasses',
        category: 'sunglasses',
        frameType: { id: '2', name: 'Round' },
        material: { id: '2', name: 'Metal' },
        lensTypes: [{ id: '2', name: 'Photochromic' }],
        colors: [{ id: '2', name: 'Brown', hexCode: '#8B4513' }],
        sizes: [{ id: '2', name: 'Large', width: 58, height: 48, bridge: 22 }],
        treatments: [{ id: '2', name: 'UV' }],
        price: 199.99,
        images: ['/api/placeholder/400/300'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '3',
        sku: 'EG-002',
        name: 'Bold Square Frames',
        category: 'eyeglasses',
        frameType: { id: '3', name: 'Square' },
        material: { id: '3', name: 'TR90' },
        lensTypes: [{ id: '3', name: 'AR Lens' }],
        colors: [{ id: '3', name: 'Blue', hexCode: '#1D4ED8' }],
        sizes: [{ id: '1', name: 'Medium', width: 54, height: 44, bridge: 20 }],
        treatments: [{ id: '1', name: 'Blue Light' }, { id: '3', name: 'AR' }],
        price: 179.99,
        images: ['/api/placeholder/400/300'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '4',
        sku: 'CL-001',
        name: 'Daily Contact Lenses',
        category: 'contact-lenses',
        price: 89.99,
        images: ['/api/placeholder/400/300'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: '5',
        sku: 'EG-003',
        name: 'Vintage Cat-Eye Frames',
        category: 'eyeglasses',
        frameType: { id: '4', name: 'Cat-Eye' },
        material: { id: '1', name: 'Acetate' },
        lensTypes: [{ id: '1', name: 'Blue Light Lens' }],
        colors: [{ id: '1', name: 'Black', hexCode: '#000000' }],
        sizes: [{ id: '2', name: 'Large', width: 58, height: 48, bridge: 22 }],
        treatments: [{ id: '1', name: 'Blue Light' }],
        price: 219.99,
        images: ['/api/placeholder/400/300'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  },

  getById: async (id: string): Promise<Product | null> => {
    await delay(400);
    return null;
  },

  create: async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    await delay(800);
    return {
      ...product,
      id: `PROD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  update: async (id: string, product: Partial<Product>): Promise<Product> => {
    await delay(600);
    return product as Product;
  },

  delete: async (id: string): Promise<void> => {
    await delay(400);
  },
};

// Orders API
export const ordersApi = {
  getAll: async (): Promise<Order[]> => {
    await delay(600);
    return [];
  },

  getById: async (id: string): Promise<Order | null> => {
    await delay(400);
    return null;
  },

  updateStatus: async (id: string, status: Order['status']): Promise<Order> => {
    await delay(500);
    return {} as Order;
  },
};

// Users API
export const usersApi = {
  getAll: async (): Promise<User[]> => {
    await delay(600);
    return [];
  },

  getById: async (id: string): Promise<User | null> => {
    await delay(400);
    return null;
  },

  updateStatus: async (id: string, status: User['status']): Promise<User> => {
    await delay(500);
    return {} as User;
  },
};

// Simulation Settings API
export const simulationApi = {
  getSettings: async (): Promise<SimulationSettings> => {
    await delay(400);
    return {
      pd: {
        defaultMono: 32,
        defaultBino: 64,
        defaultNear: 60,
        defaultFar: 64,
        errorMargin: 2,
      },
      hp: {
        default: 25,
        errorMargin: 1,
      },
      photochromic: {
        darkeningLevels: [10, 30, 50, 70, 90],
        colorTransitions: ['gray', 'brown', 'green'],
        behaviorCurves: [0.5, 1.0, 1.5, 2.0],
      },
      ar: {
        reflectionColors: ['#00FFFF', '#FF00FF', '#FFFF00'],
        intensityPresets: [0.3, 0.5, 0.7, 0.9],
        blendModes: ['normal', 'multiply', 'screen'],
      },
      thickness: {
        indexRanges: [
          { min: 1.5, max: 1.6, label: 'Standard' },
          { min: 1.6, max: 1.7, label: 'Mid Index' },
          { min: 1.7, max: 1.8, label: 'High Index' },
        ],
        powerThresholds: [-6, -3, 0, 3, 6],
        labels: { thin: 2, medium: 4, thick: 6 },
      },
    };
  },

  updateSettings: async (settings: Partial<SimulationSettings>): Promise<SimulationSettings> => {
    await delay(600);
    return settings as SimulationSettings;
  },
};

// Optometry Records API
export const optometryApi = {
  getAll: async (): Promise<OptometryRecord[]> => {
    await delay(600);
    return [];
  },

  create: async (record: Omit<OptometryRecord, 'id' | 'createdAt'>): Promise<OptometryRecord> => {
    await delay(800);
    return {
      ...record,
      id: `OPT-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
  },

  updateStatus: async (id: string, status: OptometryRecord['status']): Promise<OptometryRecord> => {
    await delay(500);
    return {} as OptometryRecord;
  },
};

// Frame Archive API
export const frameArchiveApi = {
  getAll: async (): Promise<FrameArchive[]> => {
    await delay(600);
    return [];
  },

  create: async (frame: Omit<FrameArchive, 'id' | 'createdAt'>): Promise<FrameArchive> => {
    await delay(800);
    return {
      ...frame,
      id: `FRAME-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
  },
};

