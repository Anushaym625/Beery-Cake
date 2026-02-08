import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, XCircle } from 'lucide-react';
import heroVideo from '../assets/hero-video.mp4';

const Hero = () => {
    return (
        <section className="hero" style={{
            position: 'relative',
            height: '100vh',
            width: '100%',
            // overflow: 'hidden', // Removed to allow SVG to hang out
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white' // Default text color for overlay
        }}>
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'translate(-50%, -50%)',
                    zIndex: -1,
                    overflow: 'hidden' // Ensure video stays contained visually if needed, though object-fit handles it
                }}
            >
                <source src={heroVideo} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Overlay Gradient for readability */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(0,0,0,0.4)', // Dark overlay
                zIndex: 0
            }}></div>

            {/* Centered Content */}
            <div className="container" style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                maxWidth: '800px'
            }}>
                <span style={{
                    textTransform: 'uppercase',
                    fontSize: '1rem',
                    letterSpacing: '3px',
                    color: 'var(--color-secondary)', // Use pink/secondary for contrast
                    fontWeight: '600',
                    marginBottom: '1.5rem',
                    display: 'block',
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                    New York Collection
                </span>
                <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '5rem',
                    lineHeight: '1.1',
                    textTransform: 'uppercase',
                    color: 'white',
                    marginBottom: '2rem',
                    textShadow: '0 4px 8px rgba(0,0,0,0.3)'
                }}>
                    Healthy <br />
                    <span style={{ color: 'var(--color-secondary)' }}>Indulgence</span>
                </h1>
                <p style={{
                    fontSize: '1.3rem',
                    color: '#f0f0f0',
                    marginBottom: '3rem',
                    lineHeight: '1.6',
                    textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                }}>
                    Whole ingredients. Zero guilt. A cheesecake that tastes as good as it looks.
                </p>
                <Link to="/cakes">
                    <button className="btn btn-primary" style={{ padding: '1.2rem 3.5rem', fontSize: '1.1rem' }}>
                        View Menu
                    </button>
                </Link>
            </div>

            {/* Features Integration - Positioned Above the Wave */}
            <div className="hero-features" style={{
                position: 'absolute',
                bottom: '80px', // Default (Desktop)
                left: 0,
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                gap: '4rem',
                zIndex: 3,
                flexWrap: 'wrap',
                padding: '0 2rem'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Leaf size={28} color="var(--color-secondary)" />
                    <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>Ideal for</h4>
                        <p style={{ fontSize: '0.8rem', color: '#ddd' }}>proper nutrition</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Award size={28} color="var(--color-secondary)" />
                    <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>Low-calorie</h4>
                        <p style={{ fontSize: '0.8rem', color: '#ddd' }}>and beneficial</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <XCircle size={28} color="var(--color-secondary)" />
                    <div style={{ textAlign: 'left' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>Does not contain</h4>
                        <p style={{ fontSize: '0.8rem', color: '#ddd' }}>dairy fat</p>
                    </div>
                </div>
            </div>

            {/* Dripping Effect SVG Separator - Updated to Light Pink */}
            <div style={{
                position: 'absolute',
                bottom: '-65px', // Moved even further down as requested
                left: 0,
                width: '110%',
                lineHeight: 0,
                zIndex: 2
            }}>
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '100%', height: '80px', display: 'block', fill: '#FFF0F5' }}>
                    <path d="M0,0V46.29c47,0,47,43.71,94,43.71s47-43.71,94-43.71,47,38.29,94,38.29,47-38.29,94-38.29,47,15.71,94,15.71,47-15.71,94-15.71,47,26.29,94,26.29,47-26.29,94-26.29,47,41.71,94,41.71,47-41.71,94-41.71,47,31.71,94,31.71,47-31.71,94-31.71V0H0Z"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
