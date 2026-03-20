import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <div className="product-card">
            <div className="product-icon">{product.icon}</div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">{product.price} BNB</p>
            <p className="product-stock">{product.stock} stock left</p>
            <button
                className="btn-add-cart"
                onClick={() => onAddToCart(product)}
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;