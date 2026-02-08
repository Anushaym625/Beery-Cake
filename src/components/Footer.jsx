import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ background: '#FFF0F5', position: 'relative', paddingTop: '10rem', paddingBottom: '4rem', color: '#555' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', lineHeight: 0, backgroundColor: '#FFFFFF' }}>
                {/* 'Mountains' Layered SVG - White background transitioning to Pink footer */}
                <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: '150px' }}>
                    <path fill="#FFF0F5" fillOpacity="1" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', textAlign: 'left', position: 'relative', zIndex: 10 }}>
                {/* Brand */}
                <div>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--color-primary)', marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>BERRY CAKE</h3>
                    <p style={{ fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                        Fresh, healthy, and delicious cakes made with love and natural ingredients.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <a href="#" style={{ color: 'var(--color-primary)' }}><Instagram size={20} /></a>
                        <a href="#" style={{ color: 'var(--color-primary)' }}><Facebook size={20} /></a>
                        <a href="#" style={{ color: 'var(--color-primary)' }}><Twitter size={20} /></a>
                    </div>
                </div>

                {/* Products */}
                <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>Products</h4>
                    <ul style={{ lineHeight: '2.2', listStyle: 'none', padding: 0 }}>
                        <li><Link to="/cakes" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Cheesecakes</Link></li>
                        <li><Link to="/cakes" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Tarts & Pies</Link></li>
                        <li><Link to="/cakes" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Cupcakes</Link></li>
                        <li><Link to="/contact" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Custom Orders</Link></li>
                    </ul>
                </div>

                {/* Company */}
                <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>Company</h4>
                    <ul style={{ lineHeight: '2.2', listStyle: 'none', padding: 0 }}>
                        <li><Link to="/about" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>About Us</Link></li>
                        <li><Link to="/contact" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Delivery</Link></li>
                        <li><Link to="/contact" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Reviews</Link></li>
                        <li><Link to="/contact" style={{ textDecoration: 'none', color: 'inherit', transition: 'color 0.3s' }}>Contacts</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 style={{ fontWeight: 'bold', marginBottom: '1rem', color: 'var(--color-text-dark)' }}>Contact Us</h4>
                    <p style={{ marginBottom: '0.8rem', display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontWeight: '600', color: 'var(--color-primary)' }}>+91 98765 43210</span>
                        <span style={{ fontSize: '0.8rem', color: '#888' }}>Mon-Sun: 9am - 9pm</span>
                    </p>
                    <p style={{ marginBottom: '0.8rem' }}>hello@berrycake.in</p>
                    <p>Shop 12, Indiranagar 100ft Road,<br />Bangalore - 560038</p>
                </div>
            </div>

            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#999', marginTop: '4rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '2rem' }}>
                <p>© 2026 Berry Cake. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer;
