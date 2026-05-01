import { whyChooseUsData } from '../data/whyChooseUsData';
import './WhyChooseUs.css';

function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why-choose-us">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Why choose us</span>
          <h2>A practical team for launches that need both polish and pace.</h2>
        </div>
        <div className="row gy-4">
          {whyChooseUsData.map(item => (
            <div key={item.id} className="col-md-6 col-xl-4">
              <div className="why-card h-100 p-4">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
