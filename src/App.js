import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from './about';
import Home from './home'
import Navbar from './nav';
import Upload from './upload';
import ContactForm from './contact';
import Research from './research';

function App() {
  return (
    <div className="App">
      <header className="App-header">
    <Router>
      <Navbar />

      <div className="container mt-4">
        <Routes>
    
          <Route path="/about" element={<About />} />
           <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research/>} />
          <Route path="/contact" element={<ContactForm />} />
     
        </Routes>
      </div>
    </Router>
      </header>
    </div>

    
  );

}

export default App;
