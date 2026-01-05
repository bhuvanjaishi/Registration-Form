import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header style={{ backgroundColor: '#f30505ff', color: 'white', padding: '10px 20px', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>NCIT College</h1>
        
        {/* Desktop Menu */}
        <nav className="desktop-menu" style={{ display: 'flex', gap: '50px' }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/about" style={linkStyle}>About</Link>
          <Link to="/contact" style={linkStyle}>Contact</Link>
          <Link to="/login" style={linkStyle}>Login</Link>
          <Link to="/register" style={linkStyle}>Register</Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="mobile-menu-btn" style={{ display: 'none', cursor: 'pointer',  }} onClick={toggleMenu}>
          {isOpen ? <X color="white" size={24} /> : <Menu color="white" size={24} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="mobile-menu" style={{
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#004080',
          position: 'absolute',
          top: '60px',
          left: 0,
          width: '100%',
          padding: '10px 0',
        
        }}>
          <Link to="/" style={mobileLinkStyle} onClick={toggleMenu}>Home</Link>
          <Link to="/about" style={mobileLinkStyle} onClick={toggleMenu}>About</Link>
          <Link to="/contact" style={mobileLinkStyle} onClick={toggleMenu}>Contact</Link>
          <Link to="/admission" style={mobileLinkStyle} onClick={toggleMenu}>Admission</Link>
          <Link to="/login" style={mobileLinkStyle} onClick={toggleMenu}>Login</Link>
          <Link to="/signup" style={mobileLinkStyle} onClick={toggleMenu}>Signup</Link>
        </nav>
      )}

      {/* Inline CSS for Links */}
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-menu {
              display: none;
            }
            .mobile-menu-btn {
              display: block;
            }
          }
        `}
      </style>
    </header>
  );
};

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: '500'
};

const mobileLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  padding: '10px 20px',
  borderBottom: '1px solid rgba(255,255,255,0.2)'
};

export default Header;
