import React from 'react';
import ProductShowcase from '../components/ProductShowcase';

const Menu = () => {
    return (
        <div style={{ paddingTop: '8rem', minHeight: '80vh' }}>
            <div className="container">
                <h1 className="section-title">Our Menu</h1>
                <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem', color: '#666' }}>
                    Explore our wide range of healthy, delicious, and sugar-free desserts.
                </p>
                <ProductShowcase />
                {/* Potentially add more categories or a full grid here later */}
            </div>
        </div>
    );
};

export default Menu;
