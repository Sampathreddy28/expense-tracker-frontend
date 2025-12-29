import React from 'react';
import { securedFetch } from './api';

const TransactionList = ({ transactions, onRefresh }) => {

    const deleteTransaction = async (id) => {
        if (!window.confirm("Delete this transaction?")) return;

        await securedFetch(`/api/transactions/${id}`, {
            method: 'DELETE',
        });

        onRefresh();
    };

    return (
        <ul className="transaction-list">
            {transactions.map(tx => (
                <li key={tx.id}>
                    {tx.description} - ₹{tx.amount}
                    <button onClick={() => deleteTransaction(tx.id)}>❌</button>
                </li>
            ))}
        </ul>
    );
};




export default TransactionList;
