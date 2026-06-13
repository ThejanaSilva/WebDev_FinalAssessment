import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import CitizenDashboard from './pages/CitizenDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import CompanyDashboard from './pages/CompanyDashboard';

const Layout = ({ children }) => {
  return (
    <div>
      <nav className="p-4 flex justify-between text-white bg-blue-800">
        <h1 className="text-xl font-bold">SLBFE Portal</h1>
        {localStorage.getItem('token') && (
          <button onClick={() => { localStorage.clear(); window.location.href = '/'; }}>Logout</button>
        )}
      </nav>
      {children}
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Login /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/citizen" element={<Layout><CitizenDashboard /></Layout>} />
        <Route path="/officer" element={<Layout><OfficerDashboard /></Layout>} />
        <Route path="/company" element={<Layout><CompanyDashboard /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;