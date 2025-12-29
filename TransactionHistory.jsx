import React, { useEffect, useState } from 'react';
import { securedFetch,TRANSACTIONS_ENDPOINT } from './api';

const TransactionHistory = ({ refreshTrigger, onEdit, onDeleted }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        const token = localStorage.getItem("token");

        // ✅ No token → do nothing
        if (!token) {
            setError("Not authenticated");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const data = await securedFetch('/api/transactions');
            setTransactions(Array.isArray(data) ? data : []);

        } catch (err) {
    console.error("Transaction fetch error:", err.message);

    if (err.message === "Token expired") {
        setError("Session expired. Please login again.");
        return; // ⛔ STOP further logic
    }

    setError("Failed to load transactions");


        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    if (!localStorage.getItem("token")) return;
    fetchData();
}, [refreshTrigger]);


    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this transaction?")) {
            return;
        }

        try {
            await securedFetch(`/api/transactions/${id}`, {
                method: 'DELETE'
            });

            if (onDeleted) onDeleted();
            fetchData();

        } catch (err) {
            console.error("Delete failed:", err.message);

            if (err.message === "Token expired") {
                localStorage.removeItem("token");
                alert("Session expired. Please login again.");
            } else {
                alert("Failed to delete transaction");
            }
        }
    };

    if (loading) return <p>Loading transactions...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="component-card">
            <h3>Transactions</h3>

            {transactions.length === 0 ? (
                <p>No transactions found</p>
            ) : (
                <table className="transaction-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((t) => (
                            <tr key={t.id}>
                                <td>{t.date ? new Date(t.date).toLocaleDateString() : '—'}</td>
                                <td>{t.description}</td>
                                <td>{t.category?.name ?? 'N/A'}</td>
                                <td>{t.type}</td>
                                <td>₹{Number(t.amount ?? 0).toFixed(2)}</td>
                                <td>
                                    <button onClick={() => onEdit(t)}>Edit</button>
                                    <button
                                        onClick={() => handleDelete(t.id)}
                                        style={{ marginLeft: '8px', color: 'red' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default TransactionHistory;
