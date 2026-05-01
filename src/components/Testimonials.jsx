import { testimonialsData } from '../data/testimonialsData';
import './Testimonials.css';

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Client notes</span>
          <h2>What Our Customers Say</h2>
        </div>
        <div className="row gy-4">
          {testimonialsData.map(testimonial => (
            <div key={testimonial.id} className="col-md-6 col-lg-4">
              <div className="testimonial-card h-100 text-center">
                <img src={testimonial.image} alt={testimonial.name} width="100" height="100" loading="lazy" className="mb-3 rounded-circle" />
                <p className="mb-3">"{testimonial.message}"</p>
                <h4 className="mb-0">- {testimonial.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
