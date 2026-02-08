import React, { useState } from 'react';
import cake1 from '../assets/product-cake-1.png';
import cake2 from '../assets/product-cake-2.png';
import cake3 from '../assets/product-cake-3.png';

const ProductCard = ({ img, title, desc, price }) => (
    <div style={{
        textAlign: 'center',
        width: '300px',
        marginBottom: '3rem'
    }}>
        <div style={{
            height: '250px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
        }}>
            <img src={img} alt={title} style={{ maxHeight: '100%', maxWidth: '100%', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))' }} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '0.5rem', color: '#333' }}>{title}</h3>
        <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: '1rem', lineHeight: '1.4' }}>{desc}</p>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>{price}</div>
        <button className="btn btn-primary" style={{ padding: '0.6rem 2.5rem' }}>Buy</button>
    </div>
);

const ProductShowcase = () => {
    const [activeTab, setActiveTab] = useState('Cheesecakes');
    const tabs = ['Cheesecakes', 'Biscuits', 'Waffles', 'Yogurts'];

    return (
        <section style={{ padding: '4rem 0', background: 'white' }}>
            <div className="container">
                <h2 className="section-title">Just Look At<br />These Cakes</h2>

                {/* Tabs */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '4rem' }}>
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                border: 'none',
                                background: 'none',
                                fontSize: '1rem',
                                fontWeight: activeTab === tab ? '700' : '400',
                                color: activeTab === tab ? 'var(--color-primary)' : '#aaa',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                        >
                            {activeTab === tab && (
                                <div style={{
                                    position: 'absolute',
                                    left: '-15px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: '10px',
                                    height: '10px',
                                    background: 'var(--color-primary)',
                                    borderRadius: '50%'
                                }} />
                            )}
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
                    <ProductCard
                        img={cake1}
                        title="Cheesecake 'Fitonyashka'"
                        desc="Strawberry curd mousse based on low-fat cottage cheese"
                        price="2500 rub."
                    />
                    <ProductCard
                        img={cake2}
                        title="Cake 'Chocolate Bliss'"
                        desc="Rich dark chocolate with ganache and truffle layers"
                        price="2500 rub."
                    />
                    <ProductCard
                        img={cake3}
                        title="Tart 'PP-Berry'"
                        desc="Delicate pastry with custard and fresh summer berries"
                        price="2500 rub."
                    />
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
