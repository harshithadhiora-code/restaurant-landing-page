import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Testimonials from "./components/Testimonials";
import AppDownload from "./components/AppDownload";


function App() {
  return (
    <>
      <Navbar />
      <Hero />     {/* ✅ THIS MUST BE HERE */}
      <Menu />
      <Testimonials />
      <About />
      <AppDownload />
      <Contact />
       
    </>
  );
}

export default App;
