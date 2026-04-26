import './App.css'
import React, { useState } from 'react';
import Footer from './components/Footer';
import Body from './components/Body';
import Navbar from './components/Navbar';

function App() {
  
  return (
    
    <div className='mx-auto my-2 w-full max-w-5xl px-3 sm:px-4'>
      <Navbar/>
      <Body/>
      <Footer/>
    </div>

    
  );
}

export default App;
