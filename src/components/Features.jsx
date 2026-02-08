import React from 'react';
import { Leaf, Award, XCircle } from 'lucide-react'; // Using Lucide icons to approximate the design

const FeatureItem = ({ icon, title, subtitle }) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        textAlign: 'left'
    }}>
        <div style={{ color: 'var(--color-primary)' }}>
            {icon}
        </div>
        <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#555' }}>{title}</h4>
            {subtitle && <p style={{ fontSize: '0.8rem', color: '#888' }}>{subtitle}</p>}
        </div>
    </div>
);

const Features = () => {
    return (
        <section className="features" style={{
            padding: '2rem 0',
            background: 'white',
            position: 'relative',
            zIndex: 2
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '4rem',
                flexWrap: 'wrap'
            }}>
                <FeatureItem
                    icon={<Leaf size={32} />}
                    title="Ideal for"
                    subtitle="proper nutrition"
                />
                <FeatureItem
                    icon={<Award size={32} />}
                    title="Low-calorie"
                    subtitle="and beneficial"
                />
                <FeatureItem
                    icon={<XCircle size={32} />}
                    title="Does not contain"
                    subtitle="dairy fat"
                />
            </div>
        </section>
    );
};

export default Features;
