import React from 'react';
import ProductList from '../components/ProductList';
import { products } from '../data/products';

const Store = ({ onAddToCart }) => {
    return (
        <div className="page-container store-page">
            <header className="store-header">
                <h1>Store</h1>
                <p className="subtitle">buy more stuff</p>
            </header>
            <ProductList products={products} onAddToCart={onAddToCart} />
        </div>
    );
};

export default Store;