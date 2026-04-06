import { useState } from 'react'
import './contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  
  const [focused, setFocused] = useState({})

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFocus = (field) => {
    setFocused({ ...focused, [field]: true })
  }

  const handleBlur = (field) => {
    setFocused({ ...focused, [field]: false })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section className="modern-contact" id="contact">
      <div className="contact-container-modern">
        <div className="contact-left">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let's work <span className="gradient-text">together</span></h2>
          <p className="contact-description">
            Have a project in mind? I'm just one message away. Let's create something amazing together.
          </p>
          
          <div className="contact-methods">
            <div className="contact-method">
              <div className="method-icon">📧</div>
              <div>
                <h4>Email</h4>
                <p>ashleymargarethdiaz@gmail.com</p>
              </div>
            </div>
            <div className="contact-method">
              <div className="method-icon">📱</div>
              <div>
                <h4>Phone</h4>
                <p>+1 (234) 567-8900</p>
              </div>
            </div>
            <div className="contact-method">
              <div className="method-icon">📍</div>
              <div>
                <h4>Location</h4>
                <p>Leganes,</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="contact-right">
          <form className="modern-form" onSubmit={handleSubmit}>
            <div className="form-group-modern">
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                onFocus={() => handleFocus('name')}
                onBlur={() => handleBlur('name')}
              />
              <label className={focused.name || formData.name ? 'floating' : ''}>
                Ashley Margareth Diaz
              </label>
            </div>
            
            <div className="form-group-modern">
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                onFocus={() => handleFocus('email')}
                onBlur={() => handleBlur('email')}
              />
              <label className={focused.email || formData.email ? 'floating' : ''}>
                Email Address
              </label>
            </div>
            
            <div className="form-group-modern">
              <textarea
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                onFocus={() => handleFocus('message')}
                onBlur={() => handleBlur('message')}
              ></textarea>
              <label className={focused.message || formData.message ? 'floating' : ''}>
                Your Message
              </label>
            </div>
            
            <button type="submit" className="submit-button-modern">
              Send Message
              <svg className="send-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact