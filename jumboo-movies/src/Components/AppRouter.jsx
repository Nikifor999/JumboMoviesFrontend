// src/Components/AppRouter.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './MainLayout';
import Error from './UI/error/Error';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import ResetPass from '../pages/ResetPass';
import Profile from '../pages/Profile';
import Films from './Films';
import Actors from './Actors';
import Directors from './Directors'; // Import the Directors component

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/log-in" element={<Login />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/reset-pass" element={<ResetPass />} />

            <Route element={<MainLayout />}>
                <Route path="/" element={<Films />} />
                <Route path="/films" element={<Films />} />
                <Route path="/actors" element={<Actors />} />
                <Route path="/directors" element={<Directors />} /> {/* Directors route */}
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Error />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;
