import React from 'react';
import { Link } from 'react-router-dom';
import ingredientCake from '../assets/ingredient-cake.png';

const Annotation = ({ label, top, left, right }) => (
    <div style={{
        position: 'absolute',
        top: top,
        left: left,
        right: right,
        fontSize: '0.8rem',
        color: '#888',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    }}>
        {/* Dot */}
        <div style={{ width: '8px', height: '8px', background: '#e0a0a0', borderRadius: '50%' }}></div>
        {label}
    </div>
);

const Ingredients = () => {
    return (
        <section style={{
            padding: '6rem 0',
            background: 'linear-gradient(180deg, #FFFFFF 0%, #FFF0F5 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Top Wave (Inverse) - Simplified for speed */}

            <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
                <h2 className="section-title">Secret of Our Cakes<br />in Natural Ingredients</h2>
                <p style={{ color: '#888', marginBottom: '4rem', fontSize: '0.9rem' }}>We use only high-quality, fresh<br />and healthy products for our desserts</p>

                <div style={{ position: 'relative', display: 'inline-block', maxWidth: '600px', margin: '0 auto' }}>
                    <img
                        src={ingredientCake}
                        alt="Cake Layers"
                        style={{ width: '100%', borderRadius: '10px' }}
                    />

                    {/* Annotations (Hardcoded positions for demo) */}
                    <div style={{ position: 'absolute', top: '20%', left: '-120px', textAlign: 'right', display: 'flex', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: '#888', marginRight: '10px' }}>Almond flour for<br />sponge cake</span>
                        <div style={{ width: '40px', height: '1px', background: '#ccc' }}></div>
                    </div>

                    <div style={{ position: 'absolute', top: '50%', left: '-150px', textAlign: 'right', display: 'flex', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: '#888', marginRight: '10px' }}>Stevia for<br />sweetness</span>
                        <div style={{ width: '40px', height: '1px', background: '#ccc' }}></div>
                    </div>

                    <div style={{ position: 'absolute', top: '30%', right: '-120px', textAlign: 'left', display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '1px', background: '#ccc' }}></div>
                        <span style={{ fontSize: '0.8rem', color: '#888', marginLeft: '10px' }}>Fresh berries<br />for decoration</span>
                    </div>

                    <div style={{ position: 'absolute', top: '60%', right: '-140px', textAlign: 'left', display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '1px', background: '#ccc' }}></div>
                        <span style={{ fontSize: '0.8rem', color: '#888', marginLeft: '10px' }}>Natural yogurt<br />for filling</span>
                    </div>
                </div>

                <div style={{ marginTop: '4rem' }}>
                    <p style={{ fontWeight: 'bold', color: '#666', marginBottom: '1rem', fontSize: '0.9rem' }}>WANT TO KNOW MORE?</p>
                    <p style={{ fontSize: '0.8rem', color: '#999', marginBottom: '2rem' }}>Leave a request for a call,<br />and we will tell you EVERYTHING about our ingredients</p>
                    <Link to="/about">
                        <button className="btn btn-primary">Find Out More</button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Ingredients;
