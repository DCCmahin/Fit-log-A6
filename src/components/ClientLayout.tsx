
'use client'
import { Productprovider } from '@/context/Productcontext';
import React, { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

const ClientLayout = ({children}:{children:ReactNode}) => {
    return (
        <div>
           <Productprovider>
            
              <Navbar/>
        {children}
          
           <Footer/>
          
        <Toaster/>
            </Productprovider> 
        </div>
    );
};

export default ClientLayout;