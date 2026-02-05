import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data';
import { ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <>
            <HeroBanner />

            {/* Categories Section */}
            <section className="container" style={{ margin: '3rem auto' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
                    Shop by Category
                </h2>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1.5rem' }}>
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            style={{
                                backgroundColor: cat.color,
                                borderRadius: 'var(--radius)',
                                padding: '1.5rem',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'transform 0.2s',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                            className="hover:shadow-md"
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>
                                {/* Icons or Images could go here, using first letter for now if no image */}
                                {cat.name.charAt(0)}
                            </div>
                            <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-dark)' }}>{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="container" style={{ margin: '3rem auto' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', borderLeft: '4px solid var(--primary)', paddingLeft: '1rem' }}>
                        Featured Products
                    </h2>
                    <a href="/products" className="flex items-center gap-1 text-primary" style={{ fontWeight: '500' }}>
                        View All <ArrowRight size={18} />
                    </a>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {products.slice(0, 4).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Best Sellers Section */}
            <section className="container" style={{ margin: '3rem auto', paddingBottom: '3rem' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', borderLeft: '4px solid var(--accent)', paddingLeft: '1rem' }}>
                        Best Sellers
                    </h2>
                    <a href="/products" className="flex items-center gap-1 text-primary" style={{ fontWeight: '500' }}>
                        View All <ArrowRight size={18} />
                    </a>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {products.slice(4, 8).map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </>
    );
};

export default Home;
