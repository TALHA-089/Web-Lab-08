import React from 'react';
import { NavLink } from 'react-router-dom';
import CartButton from './CartButton';

const Navbar = ({ cartCount }) => {
    return (
        <nav className="navbar">
            <div className="nav-brand">StoreApp</div>
            <div className="nav-links">
                <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
                <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink>
                <NavLink to="/store" className={({ isActive }) => isActive ? 'active' : ''}>Store</NavLink>
                <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink>
            </div>
            <CartButton cartCount={cartCount} />
        </nav>
    );
};

export default Navbar;