import React, { useState } from 'react';
import { securedFetch } from './api';

const EditTransaction = ({ transaction, onClose, onUpdated }) => {
    const [formData, setFormData] = useState({
        amount: transaction.amount,
        description: transaction.description,
        type: transaction.type,
        categoryId: transaction.categoryId
    });

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();

        await securedFetch(`/api/transactions/${transaction.id}`, {
            method: 'PUT',
            body: JSON.stringify({
                ...formData,
                amount: Number(formData.amount)
            })
        });

        onUpdated();
        onClose();
    };

    return (
        <div className="modal">
            <h3>Edit Transaction</h3>

            <input
                name="amount"
                type="number"
                value={formData.amount}
                onChange={handleChange}
            />

            <input
                name="description"
                value={formData.description}
                onChange={handleChange}
            />

            <select name="type" value={formData.type} onChange={handleChange}>
                <option value="EXPENSE">Expense</option>
                <option value="INCOME">Income</option>
            </select>

            <button onClick={handleSubmit}>Save</button>
            <button onClick={onClose}>Cancel</button>
        </div>
    );
};

export default EditTransaction;
