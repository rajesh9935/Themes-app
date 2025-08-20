
import React from 'react'
import './index.css'; 
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ContextProvider from "./Context/ContextProvider"
import Header from './Component/Header';
import Home from './Component/Home';
import About from './Component/About';
import Contact from './Component/Contact';
import Nav from './Component/Nav';


const App = () => {
  return (
    
    <Router>
      <ContextProvider>
        <Header/>
        <Nav/>
         <Routes>
          <Route path="/" element={<Home/>} />
           <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
     </ContextProvider>
    </Router>
  )
}

export default App