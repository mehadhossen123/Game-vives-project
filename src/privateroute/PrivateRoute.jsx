import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthContext';
import { RiPictureInPictureLine } from 'react-icons/ri';
import { Navigate } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user,loading}=use(AuthContext)
    if(loading){
        return <h1>Loading ....</h1>
    }
    if(user){
        return children
    }

    return <Navigate to="/auth/login"></Navigate>
};

export default PrivateRoute;