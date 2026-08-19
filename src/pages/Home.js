import React from 'react';

function Home() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      flexDirection: 'column',
      gap: '0',
    }}>
      <div style={{
        width: '56px',
        height: '56px',
        background: '#16a34a',
        borderRadius: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px',
      }}>
        <span style={{
          color: '#fff',
          fontSize: '28px',
          fontWeight: '900',
          fontFamily: 'Inter, sans-serif',
        }}>A</span>
      </div>
      <h1 style={{
        fontSize: '22px',
        fontWeight: '800',
        color: '#111827',
        marginBottom: '8px',
        fontFamily: 'Inter, Segoe UI, sans-serif',
      }}>Ashutosh Agency</h1>
      <p style={{
        color: '#6b7280',
        fontSize: '14px',
        marginBottom: '24px',
        fontFamily: 'Inter, Segoe UI, sans-serif',
      }}>Website coming soon.</p>
      <a href="/privacy" style={{
        fontSize: '13px',
        color: '#16a34a',
        fontWeight: '600',
        fontFamily: 'Inter, Segoe UI, sans-serif',
      }}>Privacy Policy →</a>
    </div>
  );
}

export default Home;