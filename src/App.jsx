import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { EventProvider } from './contexts/EventContext'
import Header from './components/Header'
import PrivateRoute from './components/PrivateRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import AddEvent from './pages/AddEvent'
import Help from './components/Help'

function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <Header />
        <div className="container main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/help" element={<Help />} />
            <Route path="/" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/add-event" element={
              <PrivateRoute>
                <AddEvent />
              </PrivateRoute>
            } />
          </Routes>
        </div>
      </EventProvider>
    </AuthProvider>
  )
}

export default App