// src/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { securedFetch } from './api'; // Import the new utility

function Dashboard() {
    const [balance, setBalance] = useState('Loading...');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        // We will try to fetch the balance from a secured endpoint
        async function fetchBalance() {
            try {
                // Use a secured endpoint from your Spring Boot API
                const data = await securedFetch('/api/transactions/balance'); 
                
                // Assuming your API returns a JSON object like { balance: 123.45 }
                setBalance(`$${data.balance.toFixed(2)}`); 
            } catch (err) {
                setError(`Could not load data: ${err.message}`);
                setBalance('N/A');
            } finally {
                setLoading(false);
            }
        }
        
        // Only fetch if a token exists (i.e., user is theoretically logged in)
        if (localStorage.getItem('token')) {
            fetchBalance();
        } else {
            setError("You are not logged in.");
            setLoading(false);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        // In a real app, force navigation to the login page
        alert("Logged out! Token cleared."); 
        window.location.reload(); // Simple reload to show login screen again
    };

    if (loading) return <div>Loading Expense Tracker Dashboard...</div>;

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
            <h2>Expense Tracker Dashboard</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <div style={{ border: '1px solid green', padding: '15px', marginBottom: '20px' }}>
                <h3>Current Balance (Secured Data)</h3>
                <h1>{balance}</h1>
            </div>

            <p>Welcome, Admin! This data confirms your JWT is working correctly.</p>
            
            <button 
                onClick={handleLogout} 
                style={{ padding: '10px', background: 'red', color: 'white' }}
            >
                Logout
            </button>
        </div>
    );
}

export default Dashboard;