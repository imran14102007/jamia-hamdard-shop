import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: '#ccc', paddingTop: '3rem', paddingBottom: '1rem' }}>
            <div className="container">
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>

                    {/* About Section */}
                    <div>
                        <h3 style={{ color: 'var(--white)', marginBottom: '1rem', borderBottom: '2px solid var(--primary)', display: 'inline-block' }}>Jamia Hamdard Shop</h3>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                            Your one-stop shop for all college essentials. From notes and books to hostel needs, we've got you covered.
                            Inspired by the spirit of Jamia Hamdard University.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Quick Links</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '0.5rem' }}><a href="#" className="hover:text-primary">About Us</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="#" className="hover:text-primary">Contact Us</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="#" className="hover:text-primary">Terms & Conditions</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                            <li style={{ marginBottom: '0.5rem' }}><a href="#" className="hover:text-primary">FAQs</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Contact Us</h3>
                        <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
                            <MapPin size={18} style={{ color: 'var(--primary)' }} />
                            <span>Jamia Hamdard, New Delhi</span>
                        </div>
                        <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
                            <Phone size={18} style={{ color: 'var(--primary)' }} />
                            <span>+91 7992236947</span>
                        </div>
                        <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem' }}>
                            <Mail size={18} style={{ color: 'var(--primary)' }} />
                            <span>imran1410@gmail.com</span>
                        </div>
                        <div style={{ marginTop: '0.5rem', fontSize: '0.8.5rem', fontStyle: 'italic', color: 'var(--primary)' }}>
                            Created by Imran Ahmad
                        </div>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Follow Us</h3>
                        <div className="flex gap-4">
                            <a href="#" style={{ color: 'var(--white)' }}><Facebook /></a>
                            <a href="#" style={{ color: 'var(--white)' }}><Instagram /></a>
                            <a href="#" style={{ color: 'var(--white)' }}><Twitter /></a>
                        </div>
                        <div style={{ marginTop: '1rem' }}>
                            <p>Subscribe to our newsletter</p>
                            <div className="flex" style={{ marginTop: '0.5rem' }}>
                                <input type="email" placeholder="Your email" style={{ padding: '0.5rem', borderRadius: '4px 0 0 4px', border: 'none', outline: 'none' }} />
                                <button className="btn-primary" style={{ borderRadius: '0 4px 4px 0' }}>Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid #333', paddingTop: '1rem', textAlign: 'center', fontSize: '0.8rem' }}>
                    <p>&copy; {new Date().getFullYear()} Jamia Hamdard Shop. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
