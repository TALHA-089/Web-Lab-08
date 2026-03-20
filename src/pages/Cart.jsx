import React from 'react';

const Cart = ({ cart }) => {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className="page-container">
            <h1>Your Cart</h1>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map((item, index) => (
                            <div key={index} className="cart-item">
                                <span className="cart-item-icon">{item.icon}</span>
                                <span className="cart-item-name">{item.name}</span>
                                <span className="cart-item-price">{item.price} BNB</span>
                            </div>
                        ))}
                    </div>
                    <div className="cart-total">
                        <strong>Total: {total.toFixed(4)} BNB</strong>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
