// src/Components/AppRouter.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Error from './UI/error/Error';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import ResetPass from '../pages/ResetPass';
import Profile from '../pages/Profile';
import Navbar from './Navbar';
import Films from '../Components/Films'; // Import the Films component
import Actors from '../Components/Actors'; // Import the Actors component

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/log-in" element={<Login />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/reset-pass" element={<ResetPass />} />
            <Route path="/films" element={<Films />} /> {/* Add this line */}
            <Route path="/actors" element={<Actors />} /> {/* Add this line */}
            <Route path="/" element={<Navbar />}>
                <Route path="/profile" element={<Profile />} />
                <Route path="*" element={<Error />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;
