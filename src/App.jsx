import Navbar from "./components/Navbar/Navbar"
import Home from "./components/Home/Home"
import About from "./components/About/About"
import Experience from "./components/Experience/Experience"
import Certificates from "./components/Certificates/Certificates"
import Projects from "./components/Projects/Projects"
import Footer from "./components/Footer/Footer"

const App = () => {
  return (
    <div className='bg-[#171d32] h-auto w-full overflow-hidden'>
       <Navbar />
       <Home />
       <About />
       <Experience />
       <Certificates />
       <Projects />
       <Footer />
    </div>
  )
}

export default App