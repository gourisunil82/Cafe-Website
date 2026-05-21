import "./App.css";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Menu from "./components/Menu";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/menu" element={<Menu/>}></Route>
        </Routes>
      </BrowserRouter>
      
      <footer style={{ 
        marginTop: '2rem',
        padding: '1rem', 
        textAlign: 'center', 
        backgroundColor: '#2c3e50',
        borderTop: '1px solid #ccc'
      }}>
        © {new Date().getFullYear()} Caffe Sera • All rights reserved
      </footer>
    </div>
  );
}

export default App;