import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Loader from "./pages/Loader";

// Lazy load all pages
const Home = lazy(() => import("./pages/Home"));
const RegisterLogin = lazy(() => import("./pages/RegisterLogin"));
const FarmerDashboard = lazy(() => import("./pages/FarmerDashboard"));
const DealerDashboard = lazy(() => import("./pages/DealerDashboard"));
const FarmerCropsPage = lazy(() => import("./pages/FarmerCropsPage"));
// const Login = lazy(() => import("./pages/Login"));
const WeatherPage = lazy(() => import("./pages/WeatherPage"));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const FarmerOrdersPage = lazy(() => import('./pages/FarmerOrdersPage'));
const YourCrops = lazy(() => import('./pages/YourCrops'));
const AddCrop = lazy(() => import('./pages/AddCrop'));  // Add this lazy import
const MarketTrends = lazy(() => import('./pages/MarketTrends'));

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/login" element={<Login />} /> */}
        <Route path="/register" element={<RegisterLogin />} />
        <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
        <Route path="/dealer-dashboard" element={<DealerDashboard />} />
        <Route path="/farmer/crops" element={<FarmerCropsPage />} />
        <Route path="/weather" element={<WeatherPage />} />
        <Route path="/order/:cropId" element={<OrderPage />} />
        <Route path="/farmer/orders" element={<FarmerOrdersPage />} />
        <Route path="/your-crops" element={<YourCrops />} />
        <Route path="/add-crop" element={<AddCrop />} />  
        <Route path="/market" element={<MarketTrends />} />

      </Routes>
    </Suspense>
  );
}

export default App;
