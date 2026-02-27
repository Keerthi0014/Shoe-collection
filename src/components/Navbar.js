import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from './CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);
  const cartItemCount = cart.length;

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) setSearchQuery(''); // Clear search when closing
  };
  const closeMenu = () => setIsOpen(false);

  // Search mappings for categories and products
  const searchMappings = {
    sneakers: '/sneakers-page',
    boots: '/boots',
    loafers: '/m-loafers',
    oxfords: '/oxfords',
    crocs: '/m-crocs',
    sandals: '/m-sandals',
    slides: '/m-slides',
    'women sneakers': '/w-sneakers',
    booties: '/w-booties',
    'women crocs': '/w-crocs',
    heels: '/w-heels',
    slippers: '/w-slipper',
    'women loafers': '/w-loafers',
    'women sandals': '/w-sandals',
    'kids sneakers': '/k-sneakers',
    'kids boots': '/k-boots',
    'kids sandals': '/k-sandels',
    'men sports': '/m-sports',
    'women sports': '/w-sports',
    collaboration: '/collaboration',
  };

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      console.log('Search query is empty');
      return;
    }

    const query = searchQuery.toLowerCase().trim();
    console.log('Search query:', query); // Debugging
    const route = searchMappings[query] || '/search';
    console.log('Navigating to:', route); // Debugging

    navigate(route, { state: { query } });
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  // Handle search icon click
  const handleSearchIconClick = () => {
    if (isSearchOpen && searchQuery.trim()) {
      handleSearch({ preventDefault: () => {} }); // Trigger search if input has value
    } else {
      toggleSearch(); // Toggle search bar visibility
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img
          src="https://media.istockphoto.com/id/1540548599/vector/sports-shoe.jpg?s=612x612&w=0&k=20&c=wmt7ZmYaUtbEwcMeW2Z-qEIX0oCToccopqSLwWaStJo="
          alt="Logo"
          className="logo-svg"
        />
      </div>

      <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
        <li>
          <Link to="/hero-section" onClick={closeMenu}>Home</Link>
        </li>
        <li className="dropdown">
          <Link to="/menpage" onClick={closeMenu}>Men</Link>
          <ul className="dropdown-menu">
            <li><Link to="/sneakers-page" onClick={closeMenu}>Sneakers</Link></li>
            <li><Link to="/boots" onClick={closeMenu}>Boots</Link></li>
            <li><Link to="/m-loafers" onClick={closeMenu}>Loafers</Link></li>
            <li><Link to="/oxfords" onClick={closeMenu}>Oxfords</Link></li>
            <li><Link to="/m-crocs" onClick={closeMenu}>Crocs</Link></li>
            <li><Link to="/m-sandals" onClick={closeMenu}>Sandals</Link></li>
            <li><Link to="/m-slides" onClick={closeMenu}>Slides</Link></li>
          </ul>
        </li>
        <li className="dropdown">
          <Link to="/womenpage" onClick={closeMenu}>Women</Link>
          <ul className="dropdown-menu">
            <li><Link to="/w-sneakers" onClick={closeMenu}>Sneakers</Link></li>
            <li><Link to="/w-booties" onClick={closeMenu}>Booties</Link></li>
            <li><Link to="/w-crocs" onClick={closeMenu}>Crocs</Link></li>
            <li><Link to="/w-heels" onClick={closeMenu}>Heels</Link></li>
            <li><Link to="/w-slipper" onClick={closeMenu}>Slippers</Link></li>
            <li><Link to="/w-loafers" onClick={closeMenu}>Loafers</Link></li>
            <li><Link to="/w-sandals" onClick={closeMenu}>Sandals</Link></li>
          </ul>
        </li>
        <li className="dropdown">
          <Link to="/kidspage" onClick={closeMenu}>Kids</Link>
          <ul className="dropdown-menu">
            <li><Link to="/k-sneakers" onClick={closeMenu}>Sneakers</Link></li>
            <li><Link to="/k-boots" onClick={closeMenu}>Boots</Link></li>
            <li><Link to="/k-sandels" onClick={closeMenu}>Sandels</Link></li>
          </ul>
        </li>
        <li className="dropdown">
          <Link to="#">Sports</Link>
          <ul className="dropdown-menu">
            <li><Link to="/m-sports" onClick={closeMenu}>Men's</Link></li>
            <li><Link to="/w-sports" onClick={closeMenu}>Women's</Link></li>
          </ul>
        </li>
        <li>
          <Link to="/Collaboration" onClick={closeMenu}>Collaboration</Link>
        </li>
      </ul>

      <div className="nav-icons">
        <Link to="/cart" className="icon cart-icon" aria-label="Cart">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-bag-heart"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M14 14V5H2v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1M8 7.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"
            />
          </svg>
          {cartItemCount > 0 && <span className="cart-count">{cartItemCount}</span>}
        </Link>

        <div className={`search-container ${isSearchOpen ? 'open' : ''}`}>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="40"
              fill="currentColor"
              className="bi bi-search search-icon"
              viewBox="0 0 16 16"
              onClick={handleSearchIconClick}
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;