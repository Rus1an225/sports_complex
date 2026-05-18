import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Catalog from './pages/Catalog/Catalog';
import Auth from './pages/Auth/Auth';
import BookingList from './pages/BookingList/BookingList';
import Header from './components/Header/Header';
import Admin from './pages/Admin/Admin';

function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  return (
    <Router>
      <div style={{ padding: '30px' }}>
        {isAuthenticated && <Header />}
        <Routes>
          <Route 
            path="/" 
            element={isAuthenticated ? <Catalog /> : <Navigate to="/auth" />} 
          />

          <Route 
            path="/bookings" 
            element={isAuthenticated ? <BookingList /> : <Navigate to="/auth" />} 
          />

          <Route 
            path="/admin" 
            element={isAuthenticated ? <Admin /> : <Navigate to="/auth" />} 
          />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;