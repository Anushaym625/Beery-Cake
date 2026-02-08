import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isHome = location.pathname === '/';

  // Dynamic colors based on route
  const textColor = isHome && !isMenuOpen ? 'white' : 'var(--color-primary)';
  const iconColor = isHome && !isMenuOpen ? 'white' : 'var(--color-primary)';
  const subTextColor = isHome ? '#eee' : '#666';

  // Toggle Body Scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMenuOpen]);

  return (
    <header className={`header ${isHome ? 'header-home' : 'header-page'}`} style={{
      padding: '1.5rem 0',
      position: 'absolute',
      width: '100%',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" className="logo" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          zIndex: 101, // Keep logo above menu
          position: 'relative'
        }} onClick={() => setIsMenuOpen(false)}>
          {/* Simple Logo Placeholder */}
          <div style={{
            width: '40px',
            height: '40px',
            background: 'var(--color-primary)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold'
          }}>
            BC
          </div>
          <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: isMenuOpen ? 'var(--color-text-dark)' : textColor }}>
            BERRY CAKE
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/cakes" className="nav-link">Menu</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
        </nav>

        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div className="phone">
            <span style={{ display: 'block', fontSize: '1rem', fontWeight: 'bold', color: textColor }}>+91 98765 43210</span>
            <span style={{ fontSize: '0.7rem', color: subTextColor }}>Free delivery in Bangalore</span>
          </div>
          <button className="btn" style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '0.5rem' }}>
            <ShoppingBag size={24} color={isMenuOpen ? 'var(--color-primary)' : iconColor} />
          </button>
          <Link to="/contact">
            <button className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.9rem' }}>
              Order Now
            </button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'none', // Hidden on desktop by default, specific CSS can override or use inline media query logic if purely JS, but we prefer CSS class
              zIndex: 101,
              position: 'relative'
            }}
            className="mobile-menu-btn"
          >
            {isMenuOpen ? <X size={28} color="var(--color-primary)" /> : <Menu size={28} color={iconColor} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        background: 'white',
        transform: isMenuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '2rem',
        zIndex: 99
      }}>
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }} onClick={() => setIsMenuOpen(false)}>Home</Link>
        <Link to="/cakes" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }} onClick={() => setIsMenuOpen(false)}>Menu</Link>
        <Link to="/about" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }} onClick={() => setIsMenuOpen(false)}>About Us</Link>
        <Link to="/contact" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#333' }} onClick={() => setIsMenuOpen(false)}>Contact</Link>

        <Link to="/contact" onClick={() => setIsMenuOpen(false)} style={{ marginTop: '2rem' }}>
          <button className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>
            Order Now
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
