import './testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart',
      photo: 'https://via.placeholder.com/100x100/667eea/ffffff?text=SJ',
      text: 'Amazing work! The attention to detail and creativity exceeded our expectations.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager',
      photo: 'https://via.placeholder.com/100x100/764ba2/ffffff?text=MC',
      text: 'Professional, timely, and incredibly talented. Would definitely work with again!'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Startup Founder',
      photo: 'https://via.placeholder.com/100x100/f093fb/ffffff?text=ER',
      text: 'Transformed our vision into a beautiful, functional website. Highly recommended!'
    }
  ]

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <span className="section-tag">Testimonials</span>
        <h2 className="section-title">What <span className="gradient-text">Clients Say</span></h2>
      </div>
      
      <div className="testimonials-grid">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="client-photo">
              <img src={testimonial.photo} alt={testimonial.name} />
            </div>
            <div className="quote-icon">"</div>
            <p className="testimonial-text">{testimonial.text}</p>
            <h4 className="client-name">{testimonial.name}</h4>
            <p className="client-role">{testimonial.role}</p>
            <div className="rating">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials