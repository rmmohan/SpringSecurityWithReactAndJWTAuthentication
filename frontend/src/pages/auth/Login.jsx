import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, tokenStore, userStore } from "../../services/api.js";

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
    const navigate = useNavigate();

    // Authentication Check on Mount
    const isTokenSet = tokenStore.getAccessToken() !== null ? true : false;
    if (isTokenSet) {
        // redirect to Home page
        navigate('/', {replace: true});
    }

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await auth.login(
                formData.username,
                formData.password,
                formData.rememberMe
            );

            const token = res?.body?.token;

            if (!token) {
                throw new Error('Authentication succeeded but no token was returned.');
            }

            // fetch user profile
            const user = {
                "username": res?.body?.username,
                "email": res?.body?.email,
                "fullName": res?.body?.fullName,
            };

            // save JWT in memory
            tokenStore.setAccessToken(token);

            // save User in memory
            userStore.setUser(user);

            // optional: show a success message briefly (not required)
            setStatusMessage({ type: 'success', text: 'Logged in.' });

            // redirect to Home page
            navigate('/', { replace: true });
        } catch (err) {
            setStatusMessage({ type: 'danger', text: err?.message || 'Login failed.' });
        }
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