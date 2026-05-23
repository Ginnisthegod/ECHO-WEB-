import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import BookRide from './pages/BookRide'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Signup from './pages/Signup'
import RequestRide from './pages/RequestRide'
import ReserveRide from './pages/ReserveRide'
import CurrentFare from './pages/CurrentFare'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/fares" element={<CurrentFare />} />
        <Route path="/request" element={
          <ProtectedRoute><RequestRide /></ProtectedRoute>
        } />
        <Route path="/reserve" element={
          <ProtectedRoute><ReserveRide /></ProtectedRoute>
        } />
        <Route path="/book" element={
          <ProtectedRoute><BookRide /></ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
      </Routes>
      <Footer />
    </AuthProvider>
  )
}
