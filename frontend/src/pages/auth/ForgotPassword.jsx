import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const forgotStyles = {
    forgotContainer: {
        maxWidth: '450px',
        margin: '100px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    }
};

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null); // { type: 'success' or 'danger', message: '...' }

    const handleSubmit = (e) => {
        e.preventDefault();
        // --- REAL API LOGIC WOULD GO HERE ---
        // Simulating API response
        if (email === 'error@example.com') {
            setStatus({ type: 'danger', message: 'Error sending reset link. Please try again.' });
        } else {
            setStatus({ type: 'success', message: 'If an account with that email exists, a password reset link has been sent.' });
            setEmail(''); // Clear form on success
        }
    };

    return (
        <div className="container">
            <div className="forgot-container bg-white" style={forgotStyles.forgotContainer}>
                <h2 className="text-center mb-4">Forgot Password</h2>
                <p className="text-center mb-4">
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                {/* Simulated Thymeleaf Status Messages */}
                {status && (
                    <div className={`alert alert-${status.type}`} role="alert">
                        {status.message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-warning w-100">Send Reset Link</button>
                </form>

                <hr />

                <p className="text-center">
                    <Link to="/login">Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;