import React from 'react';

const HeroBanner = () => {
    return (
        <div style={{
            backgroundColor: 'var(--secondary)',
            padding: '4rem 1rem',
            textAlign: 'center',
            marginTop: '1rem',
            borderRadius: 'var(--radius)',
            position: 'relative',
            overflow: 'hidden'
        }} className="container">
            {/* Decorative Background Elements could go here */}

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
                <h1 style={{
                    color: 'var(--primary)',
                    fontSize: '2.5rem',
                    marginBottom: '1rem',
                    fontWeight: '800'
                }}>
                    Welcome to Jamia Hamdard Shop
                </h1>
                <p style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-light)',
                    marginBottom: '2rem'
                }}>
                    Your Campus Essentials Hub. Get notes, books, stationery, and hostel products delivered to you.
                </p>
                <div className="flex justify-between gap-4" style={{ justifyContent: 'center' }}>
                    <button className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem' }}>Shop Now</button>
                    <button className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '0.75rem 2rem' }}>View Categories</button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
