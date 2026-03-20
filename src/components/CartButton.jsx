import React from 'react';

const CartButton = ({ cartCount }) => {
    return (
        <div className="cart-button">
            🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </div>
    );
};

export default CartButton;