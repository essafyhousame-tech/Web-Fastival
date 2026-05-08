import { useState } from 'react'
import {BrowserRouter,Routes,Route,} from "react-router-dom"
import './App.css';
import { Navbar } from "./Components/Navbar";
function App() {

  return (
  <BrowserRouter>
  <div className="Navbar">
  <Navbar/>
  </div>
  </BrowserRouter>
  
  );
}

export default App;

