import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Inline CSS for the component (based on the original HTML <style> block)
const loginStyles = {
    loginContainer: {
        maxWidth: '400px',
        margin: '100px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    }
};

const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        rememberMe: false,
    });
    const [statusMessage, setStatusMessage] = useState(null); // Used to show success/error messages

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatusMessage({ type: 'danger', text: 'Simulating login failure...' });
        // --- REAL API LOGIC WOULD GO HERE ---
        // Example API call:
        /*
        axios.post('/api/auth/login', formData)
            .then(res => {
                // Successful login, redirect user
            })
            .catch(err => {
                setStatusMessage({ type: 'danger', text: 'Invalid username or password.' });
            });
        */
    };

    return (
        <div className="container">
            <div className="login-container bg-white" style={loginStyles.loginContainer}>
                <h2 className="text-center mb-4">User Login</h2>

                {/* Simulated Thymeleaf Status Messages */}
                {statusMessage && (
                    <div className={`alert alert-${statusMessage.type}`} role="alert">
                        {statusMessage.text}
                    </div>
                )}
                {/* Note: In a real app, you'd check URL search params for messages */}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="remember-me"
                            name="rememberMe"
                            checked={formData.rememberMe}
                            onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="remember-me">Remember Me</label>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Log In</button>
                </form>

                <hr />

                <p className="text-center">
                    Don't have an account? <Link to="/register">Register Here</Link>
                </p>
                <p className="text-center">
                    <Link to="/forgot-password">Forgot Password?</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;