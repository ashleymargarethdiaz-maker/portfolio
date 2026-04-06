import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const handleClick = (e, sectionId) => {
    e.preventDefault()
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenu(false)
  }
  
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo">
          <a href="#home" onClick={(e) => handleClick(e, 'home')}>
            JD<span>.</span>
          </a>
        </div>
        
        <div className={`nav-links ${mobileMenu ? 'active' : ''}`}>
          <a href="#home" onClick={(e) => handleClick(e, 'home')}>Home</a>
          <a href="#skills" onClick={(e) => handleClick(e, 'skills')}>Skills</a>
          <a href="#projects" onClick={(e) => handleClick(e, 'projects')}>Projects</a>
          <a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact</a>
        </div>
        
        <div className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar