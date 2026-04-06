import './App.css'
import Home from './page/home'
import Skills from './page/skills'
import Projects from './page/project'
import Contact from './page/contact'
import Footer from './page/footer'

function App() {
  return (
    <div className="app">
      <Home />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App