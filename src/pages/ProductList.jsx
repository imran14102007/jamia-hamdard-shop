import React, { useState } from 'react';
import { products, categories } from '../data';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

const ProductList = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [priceRange, setPriceRange] = useState(5000);
    const [sortBy, setSortBy] = useState('featured');

    // Filter Logic
    const filteredProducts = products.filter(product => {
        const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
        const priceMatch = product.price <= priceRange;
        return categoryMatch && priceMatch;
    });

    // Sort Logic
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0; // Default featured (as ordered in data)
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>Shop All Products</h1>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                    Showing {sortedProducts.length} results
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '250px 1fr', gap: '2rem' }}>

                {/* Sidebar Filters */}
                <aside style={{ height: 'fit-content', top: '1rem', position: 'sticky' }} className="hidden md:block">
                    <div style={{ backgroundColor: 'var(--white)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
                        <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                            <Filter size={20} />
                            <h3 style={{ fontWeight: 'bold' }}>Filters</h3>
                        </div>

                        {/* Categories */}
                        <div style={{ marginBottom: '2rem' }}>
                            <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Categories</h4>
                            <div className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
                                <label className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
                                    <input
                                        type="radio"
                                        name="category"
                                        checked={selectedCategory === 'All'}
                                        onChange={() => setSelectedCategory('All')}
                                    />
                                    <span>All Categories</span>
                                </label>
                                {categories.map(cat => (
                                    <label key={cat.id} className="flex items-center gap-2" style={{ cursor: 'pointer' }}>
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={selectedCategory === cat.name}
                                            onChange={() => setSelectedCategory(cat.name)}
                                        />
                                        <span>{cat.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div>
                            <h4 style={{ fontWeight: '600', marginBottom: '1rem' }}>Max Price: ₹{priceRange}</h4>
                            <input
                                type="range"
                                min="0"
                                max="5000"
                                step="100"
                                value={priceRange}
                                onChange={(e) => setPriceRange(Number(e.target.value))}
                                style={{ width: '100%', accentColor: 'var(--primary)' }}
                            />
                            <div className="flex justify-between" style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: '0.5rem' }}>
                                <span>₹0</span>
                                <span>₹5000+</span>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <div>
                    {/* Mobile Filter Toggle & Sort */}
                    <div className="flex justify-between items-center mb-4 md:hidden" style={{ marginBottom: '1rem' }}>
                        <button className="btn btn-outline flex items-center gap-2">
                            <SlidersHorizontal size={18} /> Filters
                        </button>
                    </div>

                    <div className="flex justify-end mb-4" style={{ marginBottom: '1rem' }}>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            style={{ padding: '0.5rem', borderRadius: 'var(--radius)', borderColor: 'var(--border)' }}
                        >
                            <option value="featured">Sort by: Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Best Rating</option>
                        </select>
                    </div>

                    {sortedProducts.length > 0 ? (
                        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
                            {sortedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
                            <p>No products found matching your filters.</p>
                            <button
                                onClick={() => { setSelectedCategory('All'); setPriceRange(5000); }}
                                className="text-primary hover:underline"
                                style={{ marginTop: '0.5rem', display: 'inline-block' }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductList;
