import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data';
import { Star, ShoppingCart, Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const [quantity, setQuantity] = useState(1);

    if (!product) return <div className="container p-4">Product not found</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>

                {/* Product Image */}
                <div style={{ backgroundColor: '#f9f9f9', borderRadius: 'var(--radius)', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src={product.image} alt={product.title} style={{ maxHeight: '400px', maxWidth: '100%' }} />
                </div>

                {/* Product Info */}
                <div>
                    <div style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>{product.category}</div>
                    <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>{product.title}</h1>

                    <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
                        <div className="flex text-primary">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" />
                            ))}
                        </div>
                        <span style={{ color: 'var(--text-light)' }}>({product.reviews} reviews)</span>
                    </div>

                    <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                        <div className="flex items-baseline gap-3">
                            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{product.price}</span>
                            {product.originalPrice && (
                                <span style={{ fontSize: '1.2rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>₹{product.originalPrice}</span>
                            )}
                            {product.discount && (
                                <span style={{ color: '#ff4d4f', fontWeight: 'bold' }}>{product.discount}% OFF</span>
                            )}
                        </div>
                        <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>Inclusive of all taxes</p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4" style={{ marginBottom: '2rem' }}>
                        <div className="flex items-center" style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                style={{ padding: '0.5rem 1rem', fontSize: '1.2rem' }}
                            >-</button>
                            <span style={{ padding: '0.5rem 1rem', fontWeight: 'bold' }}>{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                style={{ padding: '0.5rem 1rem', fontSize: '1.2rem' }}
                            >+</button>
                        </div>
                        <button className="btn btn-primary flex-1 flex items-center justify-center gap-2" style={{ fontSize: '1.1rem' }}>
                            <ShoppingCart /> Add to Cart
                        </button>
                    </div>

                    {/* Features */}
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        <div className="flex items-center gap-3">
                            <Truck className="text-primary" />
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Fast Delivery</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Inside Jamia Hamdard Campus</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <RotateCcw className="text-primary" />
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Easy Returns</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>7 Days Replacement Policy</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <ShieldCheck className="text-primary" />
                            <div>
                                <div style={{ fontWeight: 'bold' }}>Secure Payment</div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>100% Secure Transaction</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
