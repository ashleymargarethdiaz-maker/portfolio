import './about.css'

function About() {
  const gallery = [
    'https://via.placeholder.com/300x300/667eea/ffffff?text=Work+1',
    'https://via.placeholder.com/300x300/764ba2/ffffff?text=Work+2',
    'https://via.placeholder.com/300x300/f093fb/ffffff?text=Work+3',
    'https://via.placeholder.com/300x300/4facfe/ffffff?text=Work+4'
  ]

  return (
    <section className="modern-about" id="about">
      <div className="about-container">
        <div className="about-text">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Passionate about <span className="gradient-text">creating</span></h2>
          <p className="about-description">
            I'm a web developer with a passion for creating beautiful, functional,
            and user-centered digital experiences. With over 5 years of experience,
            I've worked with various clients worldwide.
          </p>
          
          <div className="achievements">
            <div className="achievement">
              <div className="achievement-icon">🏆</div>
              <div>
                <h4>Awards</h4>
                <p>3 Design Awards</p>
              </div>
            </div>
            <div className="achievement">
              <div className="achievement-icon">🌍</div>
              <div>
                <h4>Clients</h4>
                <p>30+ Worldwide</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="about-gallery">
          <h3>My Workspace & Projects</h3>
          <div className="gallery-grid">
            {gallery.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`Gallery ${index + 1}`} />
                <div className="gallery-overlay">
                  <span>📸</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About