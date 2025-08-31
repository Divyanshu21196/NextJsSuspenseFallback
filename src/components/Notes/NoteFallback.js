import React from 'react';

const NoteFallback = () => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '200px',
    color: '#555'
  }}>
    <div style={{
      width: '60px',
      height: '60px',
      border: '6px solid #eee',
      borderTop: '6px solid #0070f3',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
    <style>
      {`
        @keyframes spin {
          0% { transform: rotate(0deg);}
          100% { transform: rotate(360deg);}
        }
      `}
    </style>
    <h3 style={{ marginTop: '24px' }}>Fetching your awesome notes...</h3>
    <p>Please wait a moment while we load your data.</p>
  </div>
);

export default NoteFallback;
