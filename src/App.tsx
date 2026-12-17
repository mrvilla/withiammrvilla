import Header from './components/Header';
import Exhibition from './components/Exhibition';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div id="home" className="min-h-screen bg-black">
      <Header />
      <Exhibition />
      <Portfolio />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;