import React from 'react';
import { NavLink } from 'react-router-dom';

const CartButton = ({ cartCount }) => {
    return (
        <NavLink to="/cart" className="cart-button">
            🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </NavLink>
    );
};

export default CartButton;