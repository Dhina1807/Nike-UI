import React from "react";
import Top from "./Top.jsx"
import Men from "./Men.jsx";
import Women from "./Women.jsx";
import Kids from "./Kids.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import Footer from "./Footer.jsx";
import Vomero from "./Vomero.jsx";
import Kiddo from "./Kiddo.jsx";
import Wemen from "./Wemen.jsx";  



function App() {
  
    return (
      <div>
      <BrowserRouter>
        <Top path="/"/>
   
        <Routes>
          
          <Route path="/" element={<Home/>}/>
          <Route path="/Men" element={<Men/>}/>
          <Route path="/Women" element={<Women/>}/>
          <Route path="/Kids" element={<Kids/>}/>
          <Route path="/product/:id" element={<Vomero/>}/>
          <Route path="/products/:id" element={<Kiddo/>}/>
          <Route path="/item/:id" element={<Wemen/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter> 
    
   

   
    </div>
  );
    
  
}

export default App;

