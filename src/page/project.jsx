import { useState } from 'react'
import './project.css'

function Projects() {
  const [hoveredCard, setHoveredCard] = useState(null)
  
  const projects = [
    {
      id: 1,
      title: 'UI Challage ',
      description: 'Generate stunning images using AI technology',
      tech: ['React', 'OpenAI', 'Node.js'],
      image: 'product.jpeg',
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
    },
    {
      id: 2,
      title: 'UI Challage',
      description: 'Real-time cryptocurrency tracking platform',
      tech: ['Vue.js', 'Web3', 'Chart.js'],
      image: 'music.jpeg',
      gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
    },
    {
      id: 3,
      title: 'Localis',
      description: 'Control IoT devices remotely with ease',
      tech: ['React Native', 'Firebase', 'MQTT'],
      image: 'groupproduct.jpeg',
      gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
    },
    {
      id: 4,
      title: 'Portfolio',
      description: 'Online courses with video lessons and quizzes',
      tech: ['Next.js', 'MongoDB', 'Tailwind'],
      image: 'pro.jpeg',
      gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)'
    },
  ]

  return (
    <section className="modern-projects" id="projects">
      <div className="projects-header">
        <span className="section-tag">My Work</span>
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <p className="section-subtitle">Some of my best work with visual previews</p>
      </div>
      
      <div className="projects-grid-modern">
        {projects.map((project, index) => (
          <div 
            key={project.id}
            className="project-card-modern"
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              transform: hoveredCard === index ? 'scale(1.05)' : 'scale(1)',
              transition: 'all 0.3s ease'
            }}
          >
            {/* Project Image Holder */}
            <div className="project-image-holder">
              <img 
                src={project.image} 
                alt={project.title}
                className="project-img"
              />
              <div className="image-overlay">
                <span>🔍 View Project</span>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="project-title-modern">{project.title}</h3>
              <p className="project-description-modern">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
              <div className="project-links-modern">
                <button className="live-demo">Live Demo →</button>
                <button className="source-code">Source</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects