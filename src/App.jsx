import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Inspiration from './pages/Inspiration.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import WeddingChecklist from './pages/WeddingChecklist.jsx'
import RealWeddings from './pages/RealWeddings.jsx'
import PlannerHome from './pages/PlannerHome.jsx'
import WeddingShop from './pages/WeddingShop.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/inspiration" element={<Inspiration />} />
        <Route path="/real-weddings" element={<RealWeddings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/checklist" element={<WeddingChecklist />} />
        <Route path="/planner" element={<ProtectedRoute><PlannerHome /></ProtectedRoute>} />
        <Route path="/shop" element={<WeddingShop />} />
        <Route path="/wedding-shop" element={<WeddingShop />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
