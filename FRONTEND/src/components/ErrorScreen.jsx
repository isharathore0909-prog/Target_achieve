import React from 'react';

const ErrorScreen = ({ message }) => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        gap: '20px',
        padding: '20px',
        textAlign: 'center'
    }}>
        <h2 style={{ color: '#ef4444' }}>Error Fetching Data</h2>
        <p style={{ color: '#64748b', maxWidth: '500px' }}>{message}</p>
        <button
            onClick={() => window.location.reload()}
            className="btn"
            style={{
                backgroundColor: '#16a34a',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600
            }}
        >
            Try Again
        </button>
    </div>
);

export default ErrorScreen;
