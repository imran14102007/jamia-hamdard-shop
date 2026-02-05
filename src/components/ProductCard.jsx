import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <div style={{
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            overflow: 'hidden',
            backgroundColor: 'var(--white)',
            transition: 'box-shadow 0.2s',
            display: 'flex',
            flexDirection: 'column',
            height: '100%'
        }} className="hover:shadow-md product-card">
            <div style={{ height: '200px', overflow: 'hidden', position: 'relative', background: '#f9f9f9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                    src={product.image}
                    alt={product.title}
                    style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                />
                {product.discount && (
                    <span style={{
                        position: 'absolute',
                        top: '8px',
                        left: '8px',
                        background: '#ff4d4f',
                        color: 'white',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold'
                    }}>
                        {product.discount}% OFF
                    </span>
                )}
            </div>

            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.25rem' }}>{product.category}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem', lineHeight: '1.4', flex: 1 }}>{product.title}</h3>

                <div className="flex items-center gap-1" style={{ marginBottom: '0.5rem' }}>
                    <div className="flex text-primary">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < product.rating ? "currentColor" : "none"} stroke="currentColor" />
                        ))}
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between" style={{ marginTop: 'auto' }}>
                    <div>
                        <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>₹{product.price}</span>
                        {product.originalPrice && (
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', textDecoration: 'line-through', marginLeft: '0.5rem' }}>₹{product.originalPrice}</span>
                        )}
                    </div>
                    <button style={{
                        padding: '0.5rem',
                        backgroundColor: 'var(--secondary)',
                        color: 'var(--primary)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ShoppingCart size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
