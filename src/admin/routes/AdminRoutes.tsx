import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/dashboard';

// Product Pages
import ProductListPage from '../pages/products/ProductListPage';
import ProductCreatePage from '../pages/products/ProductCreatePage';
import ProductEditPage from '../pages/products/ProductEditPage';

// Catalog Pages
import FrameTypesPage from '../pages/catalog/FrameTypesPage';
import MaterialsPage from '../pages/catalog/MaterialsPage';
import LensOptionsPage from '../pages/catalog/LensOptionsPage';
import ColorsPage from '../pages/catalog/ColorsPage';
import SizesPage from '../pages/catalog/SizesPage';

// Simulation Pages
import PDSettingsPage from '../pages/simulation/PDSettingsPage';
import HPSettingsPage from '../pages/simulation/HPSettingsPage';
import PhotochromicSettingsPage from '../pages/simulation/PhotochromicSettingsPage';
import ARSettingsPage from '../pages/simulation/ARSettingsPage';
import ThicknessRulesPage from '../pages/simulation/ThicknessRulesPage';

// Professional Module Pages
import OptometryRecordsPage from '../pages/professional/OptometryRecordsPage';
import FrameArchivePage from '../pages/professional/FrameArchivePage';
import ContactLensModulePage from '../pages/professional/ContactLensModulePage';
import BeforeAfterPage from '../pages/professional/BeforeAfterPage';

// Orders & Users Pages
import OrdersListPage from '../pages/orders/OrdersListPage';
import OrderDetailPage from '../pages/orders/OrderDetailPage';
import UsersListPage from '../pages/users/UsersListPage';
import UserDetailPage from '../pages/users/UserDetailPage';

// Settings Pages
import VirtualTryOnSettingsPage from '../pages/settings/VirtualTryOnSettingsPage';
import GlassesConfiguratorSettingsPage from '../pages/settings/GlassesConfiguratorSettingsPage';
import GeneralSettingsPage from '../pages/settings/GeneralSettingsPage';
import SimulationDefaultsPage from '../pages/settings/SimulationDefaultsPage';

export default function AdminRoutes() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        
        {/* Products */}
        <Route path="products" element={<ProductListPage />} />
        <Route path="products/create" element={<ProductCreatePage />} />
        <Route path="products/:id/edit" element={<ProductEditPage />} />
        
        {/* Catalog */}
        <Route path="frame-types" element={<FrameTypesPage />} />
        <Route path="materials" element={<MaterialsPage />} />
        <Route path="lens-options" element={<LensOptionsPage />} />
        <Route path="colors" element={<ColorsPage />} />
        <Route path="sizes" element={<SizesPage />} />
        
        {/* Simulation */}
        <Route path="simulation/pd" element={<PDSettingsPage />} />
        <Route path="simulation/hp" element={<HPSettingsPage />} />
        <Route path="simulation/photochromic" element={<PhotochromicSettingsPage />} />
        <Route path="simulation/ar" element={<ARSettingsPage />} />
        <Route path="simulation/thickness" element={<ThicknessRulesPage />} />
        
        {/* Professional Modules */}
        <Route path="optometry-records" element={<OptometryRecordsPage />} />
        <Route path="frame-archive" element={<FrameArchivePage />} />
        <Route path="contact-lens-tools" element={<ContactLensModulePage />} />
        <Route path="before-after" element={<BeforeAfterPage />} />
        
        {/* Orders & Users */}
        <Route path="orders" element={<OrdersListPage />} />
        <Route path="orders/:id" element={<OrderDetailPage />} />
        <Route path="users" element={<UsersListPage />} />
        <Route path="users/:id" element={<UserDetailPage />} />
        
        {/* Settings */}
        <Route path="settings/virtual-tryon" element={<VirtualTryOnSettingsPage />} />
        <Route path="settings/configurator" element={<GlassesConfiguratorSettingsPage />} />
        <Route path="settings/general" element={<GeneralSettingsPage />} />
        <Route path="settings/simulation-defaults" element={<SimulationDefaultsPage />} />
      </Route>
    </Routes>
  );
}
