import React, { useState } from 'react';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8080/api/auth/signup', { // <-- Use /signup
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert('Registration successful! You can now log in.');
                // Redirect to login page
            } else {
                const errorData = await response.json();
                alert(`Registration failed: ${errorData.message || 'Server error'}`);
            }
        } catch (error) {
            console.error('Registration Error:', error);
            alert('A network error occurred.');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Input fields for username, email, and password */}
            <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="Username" required />
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required />
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" required />
            <button type="submit">Register</button>
        </form>
    );
};

export default Register;