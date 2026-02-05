import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header style={{ backgroundColor: 'var(--primary)', color: 'var(--white)' }}>
            <div className="container" style={{ padding: '1rem' }}>
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                        {/* Placeholder for Logo */}
                        <span>Jamia Hamdard Shop</span>
                    </Link>

                    {/* Search Bar - Hidden on mobile, shown on md+ */}
                    <div className="flex-1" style={{ maxWidth: '500px', margin: '0 2rem', display: 'none' }} id="desktop-search">
                        <div className="flex items-center" style={{ background: 'var(--white)', borderRadius: '4px', overflow: 'hidden' }}>
                            <input
                                type="text"
                                placeholder="Search for notes, books, hostel items..."
                                style={{
                                    flex: 1,
                                    padding: '0.5rem 1rem',
                                    border: 'none',
                                    outline: 'none',
                                    color: 'var(--text-dark)'
                                }}
                            />
                            <button style={{ padding: '0.5rem', color: 'var(--primary)' }}>
                                <Search size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="flex items-center gap-1" style={{ fontSize: '0.9rem' }}>
                            <User size={20} />
                            <span id="desktop-text" style={{ display: 'none' }}>Sign In</span>
                        </Link>
                        <Link to="/cart" className="flex items-center gap-1" style={{ position: 'relative' }}>
                            <ShoppingCart size={20} />
                            <span style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '-8px',
                                background: 'var(--accent)',
                                color: 'var(--text-dark)',
                                borderRadius: '50%',
                                width: '18px',
                                height: '18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem',
                                fontWeight: 'bold'
                            }}>0</span>
                        </Link>

                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden" // You might need media queries in CSS for proper hiding
                            style={{ display: 'block' }} // Adjust based on CSS implementation
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu & Search */}
                {isMenuOpen && (
                    <div style={{ marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Search..."
                            style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: 'none',
                                marginBottom: '1rem'
                            }}
                        />
                        <nav className="flex" style={{ flexDirection: 'column', gap: '0.5rem' }}>
                            <Link to="/category/notes" onClick={() => setIsMenuOpen(false)}>Notes</Link>
                            <Link to="/category/books" onClick={() => setIsMenuOpen(false)}>Books</Link>
                            <Link to="/category/stationery" onClick={() => setIsMenuOpen(false)}>Stationery</Link>
                            <Link to="/category/hostel" onClick={() => setIsMenuOpen(false)}>Hostel Essentials</Link>
                        </nav>
                    </div>
                )}
            </div>

            {/* Categories Bar (Desktop) */}
            <div style={{ background: 'var(--primary-hover)', padding: '0.5rem 0' }} className="desktop-only">
                <div className="container flex items-center gap-4" style={{ fontSize: '0.9rem', overflowX: 'auto' }}>
                    <Link to="/category/notes">Notes</Link>
                    <Link to="/category/books">Books</Link>
                    <Link to="/category/stationery">Stationery</Link>
                    <Link to="/category/hostel">Hostel Products</Link>
                    <Link to="/category/electronics">Electronics</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
