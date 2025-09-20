import React from 'react';
import Navbar from '../component/Navbar';
import Footer from '../component/Footer';
import { Outlet } from 'react-router-dom';

const PayrollLayout = () => {
    return (
        <>
        <Navbar/>
        <section className='about_section layout_padding'>
            <Outlet/>
        </section>
        <Footer/>
        </>
    );
}

export default PayrollLayout;
