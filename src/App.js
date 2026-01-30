import './App.css';

import Home from './Pages/Home';
import Aboutpagess from './Pages/Aboutpagess';
 import Menupagesss from './Pages/Menupagesss';
 import Gallerypagess from './Pages/Gallerypagess';
 import Contactpagess from './Pages/Contactpagess';

import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>

     
   

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Aboutpagess />} />
         <Route path="/menu" element={<Menupagesss />} />
        <Route path="/gallery" element={<Gallerypagess />} />
        <Route path="/contact" element={<Contactpagess />} /> 
      </Routes>

    </BrowserRouter>
  );
}

export default App;
