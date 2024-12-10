// src/Components/AppRouter.js
import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom'; // Make sure Navigate is imported
import MainLayout from './MainLayout';
import Error from './UI/error/Error';
import Login from '../pages/Login';
import SignUp from '../pages/SignUp';
import ResetPass from '../pages/ResetPass';
import Profile from '../pages/Profile';
import Films from './Films';
import MovieDetails from './MovieDetails';
import ActorDetails from './ActorDetails'; // Import the ActorDetails component
import Actors from './Actors';
import Directors from './Directors'; // Import the Directors component
import Cookies from 'js-cookie'; // Import js-cookie for cookie management
import Chat from './Chat';

const PrivateRoute = ({ element }) => {
    const token = Cookies.get('accessToken'); // Retrieve token from cookies
    return token ? element : <Navigate to="/log-in" />;
};

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/log-in" element={<Login />} />
            <Route path="/sign-up" element={<SignUp />} />
            <Route path="/reset-pass" element={<ResetPass />} />
            <Route path="/chat" element={<Chat />} />

            <Route element={<MainLayout />}>
                <Route path="/" element={<Films />} />
                <Route path="/films" element={<Films />} />
                <Route path="/actors" element={<Actors />} />
                <Route path="/directors" element={<Directors />} /> {/* Directors route */}
                {/* Protect the Profile Route */}
                <Route path="/profile" element={<PrivateRoute element={<Profile />} />} />
                <Route path="*" element={<Error />} />
                <Route path="/movies/:id" element={<MovieDetails />} /> {/* Add this route */}
                <Route path="*" element={<Error />} />
                <Route path="/actors/:id" element={<ActorDetails />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;
