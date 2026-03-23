import React from 'react';

const DashboardHeader = ({ onExportExcel, onExportPDF }) => (
    <div className="header-section">
        <h1 className="title">District Wise Department Targets</h1>
        <div className="actions">
            <button onClick={onExportExcel} className="btn excel">
                Export Excel
            </button>
            <button onClick={onExportPDF} className="btn pdf">
                Export PDF
            </button>
        </div>
    </div>
);

export default DashboardHeader;
