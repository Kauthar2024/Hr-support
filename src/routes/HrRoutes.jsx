import React from 'react';
import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
import Home from '../pages/Home';
import HomeLayout from '../layouts/HomeLayout';
import Payroll from '../pages/Payroll';
import Login from '../pages/login';
import Registration from '../pages/registration';

const HrRoutes = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path='register' element={<Registration/>} />
            <Route index element={<Login/>} />
        <Route path='/' element={<HomeLayout/>}>
            <Route path='home' element={<Home/>} />
            <Route path='payroll' element={<Payroll/>} />
        </Route>
        </>

    )
);

export default HrRoutes;
// import React from 'react';
// import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom';
// import Home from '../pages/Home';
// import HomeLayout from '../pages/HomeLayout';

// const HrRoutes = createBrowserRouter(
//   createRoutesFromElements(
//     <Route path='/' element={<HomeLayout />}>
//       <Route index element={<Home />} />
//     </Route>
//   )
// );

// export default HrRoutes;
