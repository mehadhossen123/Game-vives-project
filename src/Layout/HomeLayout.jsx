import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';


const HomeLayout = () => {
    return (
      <div>
        <header>
          <Navbar></Navbar>
          <div className='w-11/12 mx-auto'>
          
          </div>
        </header>

        <main>
          <Outlet></Outlet>
        </main>

        <footer>
          <Footer></Footer>
        </footer>
      </div>
    );
};

export default HomeLayout;