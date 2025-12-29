import React, { useEffect, useState } from 'react';
import { securedFetch, BUDGETS_ALERTS_ENDPOINT } from './api';

function BudgetAlerts({ categoryId, month }) {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!categoryId || !month) return;

        const fetchAlerts = async () => {
            try {
                const query = `?categoryId=${categoryId}&month=${month}`;
                const data = await securedFetch(BUDGETS_ALERTS_ENDPOINT + query);
                setAlerts(data);
            } catch (err) {
                console.error("Budget Alerts Fetch Error:", err.message);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAlerts();
    }, [categoryId, month]);

    if (loading) return <p className="component-card">Checking budget alerts...</p>;
    if (error) return <p className="component-card error">❌ {error}</p>;

    if (alerts.length === 0) {
        return (
            <div className="component-card">
                <p className="success">✅ All budgets are on track</p>
            </div>
        );
    }

    return (
        <div className="component-card">
            <h3>⚠️ Budget Alerts</h3>
            <ul>
                {alerts.map((alert, idx) => (
                    <li key={idx}>
                        {alert.budgetName}: exceeded by ₹
                        {alert.currentSpending - alert.limit}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BudgetAlerts;
