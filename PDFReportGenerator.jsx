import React, { useState } from 'react';
import { REPORTS_PDF_ENDPOINT } from './api';
const response = await fetch(REPORTS_PDF_ENDPOINT, {
    headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    }
});

const blob = await response.blob();

const PDFReportGenerator = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const generatePDF = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(REPORTS_PDF_ENDPOINT, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error("Failed to generate PDF");
            }

            // ✅ MUST be blob
            const blob = await response.blob();

            // ✅ Create download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "transactions.pdf";

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);

        } catch (err) {
            console.error("PDF generation error:", err.message);
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="pdf-report-generator component-card">
            <h2>Generate PDF Report</h2>

            {error && <div className="error">Error: {error}</div>}

            <button onClick={generatePDF} disabled={isLoading}>
                {isLoading ? "Generating..." : "Generate PDF"}
            </button>
        </div>
    );
};

export default PDFReportGenerator;
