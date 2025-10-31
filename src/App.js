import { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills'
import Contact from './Contact'
import Footer from './Footer'

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    
    <div className='bg-[#0D0D0D]' >
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
  );
}

export default App;