import React from 'react';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';
import { Outlet } from 'react-router-dom';

const HomeLayout = () => {
    return (
        <>
       <Navbar/>
       <section className='offer_section layout_padding-bottom'>
        <Outlet/>
       </section>
       <Footer/>
        </>
    );
}

export default HomeLayout;
