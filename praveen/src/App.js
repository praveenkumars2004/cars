import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React, { useState } from 'react';

import BasicExample from './testbootstrapnav'; 
import CarouselFadeExample from './testcarosels'; 
import OrderingExample from './testaboutgrid'; 
import ContainerFluidBreakpointExample from './testgridproduct'; 
import Footer from './testfooter';
import ProductShowcase from './testdefaultprops'; 
import TestBlog from './testblog'; 
import ContactForm from './contactform';
import SignInPage from './testsignin';

function App() {

  return (
    <BrowserRouter>
      <BasicExample /> 
      <Routes>
        <Route path="/" element={
          <>
            <CarouselFadeExample />
            <OrderingExample />
            <TestBlog />
            <ContainerFluidBreakpointExample  /> {/* pass props */}
            <div style={{ margin: '40px auto', textAlign: 'center' }}>
               <h2
  className="text-center mb-5"
  style={{
    
    fontWeight: '1000',
    fontSize: '3rem',
    background: 'linear-gradient(90deg, #ff6f00, #ff3d00)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    letterSpacing: '1.5px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s',
  }}
  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
>
  Featured Toy Car
</h2>
              <ProductShowcase />
            </div>
            <ContactForm />
            <Footer brandName="TOYS CARS" email="support@toyscars.com" />
          </>
        } />

        <Route path="/signin" element={<SignInPage />} />
        <Route path="/Home" element={<CarouselFadeExample />} /> 
        <Route path="/testaboutgrid" element={<OrderingExample />} />
        <Route path="/testgridproduct" element={<ContainerFluidBreakpointExample  />} />
        <Route path="/testblog" element={<TestBlog />} />
        <Route path="/testdefaultprops" element={<ProductShowcase />} />
        <Route path="/contactform" element={<ContactForm />} />

        {/* 👇 new cart route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
