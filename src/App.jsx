import { Routes, Route, Outlet } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Home from './Components/Home'
import Nvbar from './Components/Nvbar'
import About from './Components/About';
import Skills from './Components/Skills';
import Experience from './Components/Experience';
import Education from './Components/Education';
import Contact from './Components/Contact';
import MyProjects from './Components/MyProjects';
import Footer from './Components/Footer';
import { Navbar } from 'react-bootstrap';



function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      
      <Nvbar/>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default App;
