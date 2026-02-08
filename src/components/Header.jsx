import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Dynamic colors based on route
  const textColor = isHome ? 'white' : 'var(--color-primary)';
  const iconColor = isHome ? 'white' : 'var(--color-primary)';
  const subTextColor = isHome ? '#eee' : '#666';

  return (
    <header className={`header ${isHome ? 'header-home' : 'header-page'}`} style={{
      padding: '1.5rem 0',
      position: 'absolute',
      width: '100%',
      top: 0,
      zIndex: 10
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
          textDecoration: 'none'
        }}>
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
          <span style={{ fontWeight: 'bold', fontSize: '1.2rem', color: textColor }}>
            BERRY CAKE
          </span>
        </Link>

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
            <ShoppingBag size={24} color={iconColor} />
          </button>
          <Link to="/contact">
            <button className="btn btn-primary" style={{ padding: '0.8rem 2rem', fontSize: '0.9rem' }}>
              Order Now
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
