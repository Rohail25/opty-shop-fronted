// Admin Constants

export const ADMIN_ROUTES = {
  dashboard: '/admin/dashboard',
  products: '/admin/products',
  productsCreate: '/admin/products/create',
  productsEdit: '/admin/products/:id/edit',
  orders: '/admin/orders',
  orderDetail: '/admin/orders/:id',
  users: '/admin/users',
  userDetail: '/admin/users/:id',
  optometryRecords: '/admin/optometry-records',
  frameArchive: '/admin/frame-archive',
  contactLensTools: '/admin/contact-lens-tools',
  beforeAfter: '/admin/before-after',
  simulationPD: '/admin/simulation/pd',
  simulationHP: '/admin/simulation/hp',
  simulationPhotochromic: '/admin/simulation/photochromic',
  simulationAR: '/admin/simulation/ar',
  simulationThickness: '/admin/simulation/thickness',
  frameTypes: '/admin/frame-types',
  materials: '/admin/materials',
  lensOptions: '/admin/lens-options',
  colors: '/admin/colors',
  sizes: '/admin/sizes',
  virtualTryOnSettings: '/admin/settings/virtual-tryon',
  configuratorSettings: '/admin/settings/configurator',
  generalSettings: '/admin/settings/general',
  simulationDefaults: '/admin/settings/simulation-defaults',
} as const;

export const THEME_COLORS = {
  primary: '#1D4ED8',
  dark: '#0F172A',
  light: '#EFF6FF',
  white: '#FFFFFF',
} as const;

