import './CTA.css';

function CTA() {
  return (
    <section id="cta" className="cta">
      <div className="container">
        <div className="cta-panel">
          <div>
            <span className="eyebrow">Next step</span>
            <h2>Ready to Get Started?</h2>
            <p>Join thousands of satisfied customers.</p>
          </div>
          <a href="#contact" className="btn btn-light btn-lg">Contact Us Today</a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
