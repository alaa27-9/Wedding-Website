import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage, { Header, Footer } from './pages/HomePage.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Inspiration from './pages/Inspiration.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import WeddingChecklist from './pages/WeddingChecklist.jsx'
import RealWeddings from './pages/RealWeddings.jsx'
import PlannerHome from './pages/PlannerHome.jsx'
import WeddingShop from './pages/WeddingShop.jsx'
import PlanningTools from './continers/planningTools.jsx'
import Dashboard from './continers/Dashbord.jsx'
import Guests from './pages/Guests.jsx'
import Vendors from './pages/Vendors.jsx'

const BudgetTracker = lazy(() => import('./pages/BudgetTracker.jsx'))

function SiteLayout() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/budget-tracker" element={
          <ProtectedRoute>
            <Suspense fallback={<p role="status">Loading budget...</p>}>
              <BudgetTracker />
            </Suspense>
          </ProtectedRoute>
        } />
        <Route element={<SiteLayout />}>
          <Route path="/checklist" element={<WeddingChecklist />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/inspiration" element={<Inspiration />} />
          <Route path="/real-weddings" element={<RealWeddings />} />
          <Route path="/shop" element={<WeddingShop />} />
          <Route path="/wedding-shop" element={<WeddingShop />} />
          <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
            <Route path="/planner" element={<PlannerHome />} />
            <Route path="/planning-tools" element={<PlanningTools />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/guests-list" element={<Guests />} />
            <Route path="/vendors" element={<Vendors />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
