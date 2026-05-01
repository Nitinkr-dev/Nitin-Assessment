import { servicesData } from '../data/servicesData';
import './Services.css';

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">What we do</span>
          <h2>Services shaped around the full digital journey.</h2>
        </div>
        <div className="row gy-4">
          {servicesData.map(service => (
            <div key={service.id} className="col-md-6 col-xl-4">
              <div className="service-card h-100">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
