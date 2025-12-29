import React, { useState } from "react";
import { securedFetch } from "./api";

const AddTransaction = ({ onAdded }) => {
    const [form, setForm] = useState({
        description: "",
        amount: "",
        type: "EXPENSE",
        categoryId: "",
        date: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const payload = {
                description: form.description,
                amount: parseFloat(form.amount),
                type: form.type,
                categoryId: form.categoryId ? Number(form.categoryId) : null,
                date: form.date
            };

            await securedFetch("/api/transactions", {
                method: "POST",
                body: JSON.stringify(payload)
            });

            // Reset form
            setForm({
                description: "",
                amount: "",
                type: "EXPENSE",
                categoryId: "",
                date: ""
            });

            // Refresh parent list
            if (onAdded) onAdded();

        } catch (err) {
            console.error("Add transaction error:", err.message);
            setError(err.message || "Failed to add transaction");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="component-card">
            <h3>Add Transaction</h3>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={form.amount}
                    onChange={handleChange}
                    required
                    step="0.01"
                />

                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                >
                    <option value="EXPENSE">Expense</option>
                    <option value="INCOME">Income</option>
                </select>

                {/* Optional category */}
                <input
                    type="number"
                    name="categoryId"
                    placeholder="Category ID (optional)"
                    value={form.categoryId}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Add Transaction"}
                </button>
            </form>
        </div>
    );
};

export default AddTransaction;
