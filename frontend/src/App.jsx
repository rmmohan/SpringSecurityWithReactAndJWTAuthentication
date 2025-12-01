import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import the components
import Login from './pages/auth/Login.jsx';
import Registration from './pages/auth/Registration.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';
import Main from './pages/content/Main.jsx';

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
                <Route path="/" element={<Main />} />
            </Routes>
        </Router>
    );
};

export default App;