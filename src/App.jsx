import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Store from './pages/Store';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Toast from './components/Toast';

function App() {
    const [cart, setCart] = useState([]);
    const [toastMessage, setToastMessage] = useState('');

    const handleAddToCart = (product) => {
        setCart((prevCart) => [...prevCart, product]);
        setToastMessage(`Added ${product.name} to cart!`);
    };

    const closeToast = () => setToastMessage('');

    return (
        <Router>
            <Toast message={toastMessage} onClose={closeToast} />

            <Routes>
                <Route path="/" element={<Layout cartCount={cart.length} />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="store" element={<Store onAddToCart={handleAddToCart} />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="cart" element={<Cart cart={cart} />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;