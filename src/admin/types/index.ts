// Admin Types and Interfaces

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff' | 'user';
  status: 'active' | 'banned' | 'deactivated';
  createdAt: string;
  prescriptions?: Prescription[];
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  orderType: 'eyeglasses' | 'sunglasses' | 'contact-lenses';
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: string;
  prescription?: Prescription;
  customization?: LensCustomization;
}

export interface Prescription {
  id: string;
  userId: string;
  pd?: {
    mono?: number;
    bino?: number;
    near?: number;
    far?: number;
  };
  hp?: number;
  spherical?: number;
  cylindrical?: number;
  axis?: number;
  baseCurve?: number;
  add?: number;
  prism?: number;
  bi?: number;
  bo?: number;
  notes?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: 'eyeglasses' | 'sunglasses' | 'contact-lenses';
  frameType?: FrameType;
  material?: Material;
  lensTypes?: LensType[];
  colors?: Color[];
  sizes?: Size[];
  treatments?: Treatment[];
  price: number;
  images: string[];
  frameImages?: string[];
  model3D?: string; // .glb/.gltf path
  createdAt: string;
  updatedAt: string;
}

export interface FrameType {
  id: string;
  name: string;
  description?: string;
}

export interface Material {
  id: string;
  name: 'Acetate' | 'Metal' | 'TR90' | 'Flex';
  description?: string;
}

export interface LensType {
  id: string;
  name: string;
  description?: string;
}

export interface Color {
  id: string;
  name: string;
  hexCode: string;
}

export interface Size {
  id: string;
  name: string;
  width?: number;
  height?: number;
  bridge?: number;
  temple?: number;
}

export interface Treatment {
  id: string;
  name: 'Blue Light' | 'Photochromic' | 'AR' | 'UV';
  description?: string;
}

export interface LensCustomization {
  id: string;
  orderId: string;
  lensType: string;
  treatment: string;
  pd: number;
  hp?: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface SimulationSettings {
  pd: {
    defaultMono: number;
    defaultBino: number;
    defaultNear: number;
    defaultFar: number;
    errorMargin: number;
  };
  hp: {
    default: number;
    errorMargin: number;
  };
  photochromic: {
    darkeningLevels: number[];
    colorTransitions: string[];
    behaviorCurves: number[];
  };
  ar: {
    reflectionColors: string[];
    intensityPresets: number[];
    blendModes: string[];
  };
  thickness: {
    indexRanges: { min: number; max: number; label: string }[];
    powerThresholds: number[];
    labels: { thin: number; medium: number; thick: number };
  };
}

export interface OptometryRecord {
  id: string;
  userId: string;
  patientName: string;
  pd?: {
    mono?: number;
    bino?: number;
    near?: number;
    far?: number;
  };
  hp?: number;
  spherical?: number;
  cylindrical?: number;
  axis?: number;
  baseCurve?: number;
  add?: number;
  prism?: number;
  bi?: number;
  bo?: number;
  notes?: string;
  attachments?: string[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface FrameArchive {
  id: string;
  name: string;
  brand?: string;
  measurements: {
    width: number;
    height: number;
    bridge: number;
    temple: number;
  };
  metadata?: Record<string, any>;
  images: string[];
  model3D?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  averagePD: number;
  topLensTypes: { name: string; count: number }[];
  totalUsers: number;
  pendingCustomizations: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
}

export interface OrderStatusData {
  status: string;
  count: number;
}

export interface LensDistributionData {
  name: string;
  value: number;
}

export interface TopFrame {
  id: string;
  name: string;
  image: string;
  salesCount: number;
  revenue: number;
}

