import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import the components
import Login from './pages/Login';
import Registration from './pages/Registration';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
// Import a dashboard/home component for the default route
// import Dashboard from './Dashboard';

const App = () => {
    return (
        <Router>
            {/* NOTE: You should include the Bootstrap CSS link in your public/index.html file */}
            <Routes>
                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Registration />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                {/* The reset password path often includes a token parameter */}
                <Route path="/reset-password" element={<ResetPassword />} />

                {/* Default/Dashboard Route (Placeholder) */}
                <Route path="/" element={<h2>Welcome to the Dashboard!</h2>} />
            </Routes>
        </Router>
    );
};

export default App;