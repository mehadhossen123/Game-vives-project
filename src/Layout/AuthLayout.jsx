import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../Component/Footer';

const AuthLayout = () => {
    return (
      <div>
        <Outlet></Outlet>
        <footer>
          <Footer></Footer>
        </footer>
      </div>
    );
};

export default AuthLayout;