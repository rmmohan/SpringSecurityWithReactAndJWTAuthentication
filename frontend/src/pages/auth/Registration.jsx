import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import {auth, tokenStore} from '../../services/api.js';

const registrationStyles = {
    registrationContainer: {
        maxWidth: '500px',
        margin: '50px auto',
        padding: '25px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    }
};

const Registration = () => {
    const navigate = useNavigate();

    // Authentication Check on Mount
    const isTokenSet = tokenStore.getAccessToken() !== null ? true : false;
    if (isTokenSet) {
        // redirect to Home page
        navigate('/', {replace: true});
    }

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [successMessage, setSuccessMessage] = useState(false);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear field-specific error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let newErrors = {};

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match.';
        }

        try {
            await auth.register(
                formData.firstName,
                formData.lastName,
                formData.username,
                formData.email,
                formData.password
            );
            setErrors({});
            setSuccessMessage(true);
        } catch (err) {
            setErrors({ submit: err?.message || 'Registration failed.' });
            setSuccessMessage(false);
        }
    };

    const renderError = (field) => {
        // Simulating Thymeleaf error display for a field
        return errors[field] ? <p className="text-danger">{errors[field]}</p> : null;
    }

    return (
        <div className="container">
            <div className="registration-container bg-white" style={registrationStyles.registrationContainer}>
                <h2 className="text-center mb-4">Create Account</h2>

                {successMessage && (
                    <div className="alert alert-success" role="alert">
                        Registration successful! Please <Link to="/login">log in</Link>.
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label htmlFor="firstName" className="form-label">First Name</label>
                        <input type="text" className="form-control" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} required />
                        {renderError('firstName')}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="lastName" className="form-label">Last Name</label>
                        <input type="text" className="form-control" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} required />
                        {renderError('lastName')}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input type="text" className="form-control" id="username" name="username" value={formData.username} onChange={handleChange} required />
                        {renderError('username')}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleChange} required />
                        {renderError('email')}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input type="password" className="form-control" id="password" name="password" value={formData.password} onChange={handleChange} required />
                        {renderError('password')}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                        <input type="password" className="form-control" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
                        {renderError('confirmPassword')}
                    </div>

                    <button type="submit" className="btn btn-success w-100 mt-3">Register</button>
                </form>

                <hr />

                <p className="text-center">
                    Already have an account? <Link to="/login">Log In</Link>
                </p>
            </div>
        </div>
    );
};

export default Registration;