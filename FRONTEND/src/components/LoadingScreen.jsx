import React from 'react';

const LoadingScreen = () => (
    <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f8fafc'
    }}>
        <div style={{
            width: '48px',
            height: '48px',
            border: '4px solid #dcfce7',
            borderTop: '4px solid #16a34a',
            borderRadius: '50%',
            animation: 'spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite'
        }}></div>
        <h3 style={{
            color: '#166534',
            marginTop: '20px',
            fontWeight: 800,
            letterSpacing: '-0.01em'
        }}>Loading...</h3>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
);

export default LoadingScreen;
