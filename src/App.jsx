import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Login/Register'
import ForgotPassword from './pages/Login/ForgotPassword'
import Profile from './pages/Profile/Profile'
import AddressList from './pages/Address/AddressList'
import AddNewAddress from './pages/Address/AddNewAddress'
import EditAddress from './pages/Address/EditAddress'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/addresses" element={<AddressList />} />
        <Route path="/addresses/new" element={<AddNewAddress />} />
        <Route path="/addresses/edit/:id" element={<EditAddress />} />
      </Routes>
    </Router>
  )
}

export default App
