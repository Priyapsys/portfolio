'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="nav-container">
        <Link href="/" className="nav-logo">
          PRIYA PARAMASIVAM
        </Link>

        <div className="nav-menu-vertical" style={{ minWidth: 'auto', padding: '0.75rem 1rem' }}>
          <div 
            className="nav-menu-header" 
            onClick={() => setIsOpen(true)}
            style={{ 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'color 0.3s'
            }}
            title="View Resume"
            onMouseOver={(e) => e.currentTarget.style.color = '#b4f441'}
            onMouseOut={(e) => e.currentTarget.style.color = 'currentColor'}
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
            <span style={{ fontSize: '15px', fontWeight: 600 }}>Resume</span>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            zIndex: 1000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '2rem',
            backdropFilter: 'blur(5px)'
          }}
          onClick={() => setIsOpen(false)}
        >
          <div 
            style={{
              position: 'relative',
              maxWidth: '100%',
              maxHeight: '100%',
              backgroundColor: '#fff',
              borderRadius: '12px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsOpen(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0,0,0,0.6)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                fontSize: '18px',
                transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.9)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
            >
              ✕
            </button>
            <div style={{ overflow: 'auto', maxHeight: '85vh', padding: '1rem', background: '#e5e7eb' }}>
              <img 
                src="/resume.png" 
                alt="Resume" 
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  margin: '0 auto',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                }}
                onError={(e) => {
                  e.currentTarget.src = 'https://via.placeholder.com/800x1131.png?text=Please+add+resume.png+to+public+folder';
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
