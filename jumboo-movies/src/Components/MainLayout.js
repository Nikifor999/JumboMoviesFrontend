// src/Components/MainLayout.js
import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div>
            <Navbar /> {/* Navbar is always visible */}
            <main style={{ padding: '20px' }}>
                <Outlet /> {/* This renders the child route component */}
            </main>
        </div>
    );
};

export default MainLayout;
