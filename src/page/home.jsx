import { useEffect, useRef } from 'react'
import './home.css'

function Home() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    
    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    setCanvasSize()
    
    const particles = []
    const particleCount = 100
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 3,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5
      })
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach(particle => {
        particle.x += particle.speedX
        particle.y += particle.speedY
        
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0
        
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`
        ctx.fill()
      })
      
      animationId = requestAnimationFrame(animate)
    }
    
    animate()
    
    window.addEventListener('resize', setCanvasSize)
    
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', setCanvasSize)
    }
  }, [])

  return (
    <section className="modern-home" id="home">
      <canvas ref={canvasRef} className="particle-canvas"></canvas>
      
      <div className="modern-home-content">
        <div className="home-layout">
          {/* Left side - Text content */}
          <div className="home-text-content">
            <div className="badge">
              <span className="badge-dot"></span>
              Available for work
            </div>
            
            <h1 className="modern-title">
             Ashley M.
              <span className="gradient-text"> EXPERIENCES</span>
              <br />UI/UX
            </h1>
            
            <p className="modern-description">
               I'm always interested in new opportunities and exciting projects.
        Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            
            <div className="modern-buttons">
              <button className="primary-btn">
                View Projects
                <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="secondary-btn">
                Let's Talk
              </button>
            </div>
            
            <div className="stats-container">
              <div className="stat">
                <h3 className="stat-number">5+</h3>
                <p className="stat-label">Experience</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <h3 className="stat-number">6+</h3>
                <p className="stat-label">Projects Done</p>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <h3 className="stat-number">25+</h3>
                <p className="stat-label">Happy Clients</p>
              </div>
            </div>
          </div>
          
          {/* Right side - Profile Photo Holder */}
          <div className="home-photo-container">
            <div className="photo-frame">
              <div className="photo-glow"></div>
              <div className="profile-photo">
                {/* Use online placeholder - replace with your actual image URL */}
               <div className="profile-photo">
               <img 
                  src="ash.jpeg"  // ← Your image URL
                  alt="Profile"
                   className="profile-img"
                  />
                </div>
                {/* OR use emoji placeholder */}
                {/* <span className="photo-placeholder">📸</span> */}
              </div>
              <div className="photo-badge">
                <span>✨ Available for hire</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
        <p>Scroll to explore</p>
      </div>
    </section>
  )
}

export default Home