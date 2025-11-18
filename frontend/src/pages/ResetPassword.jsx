import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const resetStyles = {
    resetContainer: {
        maxWidth: '450px',
        margin: '100px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    }
};

// Custom hook to get query params from URL
const useQuery = () => {
    return new URLSearchParams(useLocation().search);
};

const ResetPassword = () => {
    const query = useQuery();
    // In a real app, the token would be extracted from the URL like this:
    const token = query.get('token');

    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [status, setStatus] = useState(null); // { type: 'success' or 'danger', message: '...' }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (status && status.message === 'The passwords do not match.') setStatus(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setStatus({ type: 'danger', message: 'The passwords do not match.' });
            return;
        }

        if (!token) {
            setStatus({ type: 'danger', message: 'Invalid or expired password reset link. Please try the forgot password process again.' });
            return;
        }

        // --- REAL API LOGIC WOULD GO HERE ---
        // Simulating API success
        setStatus({ type: 'success', message: 'Your password has been reset successfully! You can now log in.' });
        setFormData({ password: '', confirmPassword: '' });
    };

    // Simulate invalid token from URL query param
    const invalidToken = query.get('invalidToken') === 'true';

    return (
        <div className="container">
            <div className="reset-container bg-white" style={resetStyles.resetContainer}>
                <h2 className="text-center mb-4">Set New Password</h2>

                {/* Simulated Thymeleaf Status Messages */}
                {(status && <div className={`alert alert-${status.type}`} role="alert">{status.message}</div>) ||
                    (invalidToken && <div className="alert alert-danger" role="alert">Invalid or expired password reset link. Please try the forgot password process again.</div>)}

                <form onSubmit={handleSubmit}>

                    {/* Hidden token field from original HTML */}
                    <input type="hidden" name="token" value={token || ''} />

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">New Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        {/* Error simulation: <p className="text-danger">Password error</p> */}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm New Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                        {/* Error simulation: <p className="text-danger">Confirm password error</p> */}
                    </div>

                    <button type="submit" className="btn btn-danger w-100">Reset Password</button>
                </form>

                <hr />

                <p className="text-center">
                    <Link to="/login">Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;