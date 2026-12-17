import './App.css'
import Header from "./components/Header"
import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Skills from "./components/Skills"
import Education from "./components/Education"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div  className="bg-neutral-800 text-white min-h-screen">
      
      <Header/>
      <Hero/>
      <Projects/>
      <Experience/>
      <Skills/>
      <Education />
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App