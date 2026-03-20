import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = ({ cartCount }) => {
    return (
        <>
            <Navbar cartCount={cartCount} />
            <main>
                <Outlet />
            </main>
        </>
    );
};

export default Layout;