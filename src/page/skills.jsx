import { useState, useEffect } from 'react'
import './skills.css'

function Skills() {
  const [animated, setAnimated] = useState(false)
  
  const skills = [
    { name: 'React', level: 90, icon: '⚛️', color: '#61dafb' },
    { name: 'JavaScript', level: 85, icon: '🟡', color: '#f7df1e' },
    { name: 'HTML5/CSS3', level: 88, icon: '🌐', color: '#e34c26' },
    { name: 'Node.js', level: 75, icon: '🟢', color: '#339933' },
    { name: 'Python', level: 70, icon: '🐍', color: '#3776ab' },
    { name: 'Git', level: 80, icon: '📝', color: '#f05032' }
  ]
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimated(true)
        }
      },
      { threshold: 0.3 }
    )
    
    const section = document.querySelector('.modern-skills')
    if (section) observer.observe(section)
    
    return () => observer.disconnect()
  }, [])

  return (
    <section className="modern-skills" id="skills">
      <div className="skills-bg-pattern"></div>
      
      <div className="skills-header">
        <span className="section-tag">My Expertise</span>
        <h2 className="section-title">Skills & <span className="gradient-text">Technologies</span></h2>
        <p className="section-subtitle">Tools and technologies I work with</p>
      </div>
      
      <div className="skills-showcase">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card-modern">
            <div className="skill-icon">{skill.icon}</div>
            <h3 className="skill-name-modern">{skill.name}</h3>
            <div className="skill-progress-container">
              <div 
                className="skill-progress-bar"
                style={{ 
                  width: animated ? `${skill.level}%` : '0%',
                  background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`
                }}
              ></div>
            </div>
            <span className="skill-percentage">{skill.level}%</span>
          </div>
        ))}
      </div>
      
      <div className="tools-section">
        <h3>Tools I Love</h3>
        <div className="tools-grid">
          {['VS Code', 'Figma', 'Postman', 'Docker', 'Vite', 'Webpack'].map((tool, i) => (
            <div key={i} className="tool-card">
              <span>{tool}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills