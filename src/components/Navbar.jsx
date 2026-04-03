import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <nav>
      <div className="container">
        <Link to="/" className="logo" onClick={() => setIsOpen(false)}>
          Portfolio
        </Link>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#fff',
            fontSize: '1.5rem',
            cursor: 'pointer'
          }}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Navigation */}
        <ul className="nav-links" style={{
          display: isOpen ? 'flex' : undefined,
          flexDirection: isOpen ? 'column' : 'row',
          position: isOpen ? 'absolute' : 'relative',
          top: isOpen ? '100%' : 'auto',
          left: 0,
          right: 0,
          background: isOpen ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
          backdropFilter: isOpen ? 'blur(10px)' : 'none',
          padding: isOpen ? '1rem' : '0'
        }}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                style={{
                  fontWeight: location.pathname === link.path ? 'bold' : 'normal',
                  borderBottom: location.pathname === link.path ? '2px solid #fff' : 'none'
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
