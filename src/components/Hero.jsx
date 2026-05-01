import './Hero.css';

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-tag">Strategy, design, development</span>
            <h1>Digital products built with clarity and momentum.</h1>
            <p>We help growing teams plan, design, launch, and improve websites, apps, and marketing systems that feel sharp from the first click.</p>
            <div className="hero-buttons">
              <a href="#services" className="btn btn-primary">Explore Services</a>
              <a href="#contact" className="btn btn-outline-primary">Start a Project</a>
            </div>
            <div className="hero-proof" aria-label="Project highlights">
              <span><strong>120+</strong> launches</span>
              <span><strong>4.9/5</strong> client rating</span>
              <span><strong>24/7</strong> support</span>
            </div>
          </div>
          <div className="hero-panel" aria-label="Featured digital product preview">
            <div className="hero-panel-top">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="hero-preview">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80&fm=webp"
                alt="Team reviewing a digital product interface"
                width="900"
                height="600"
                loading="eager"
              />
              <div className="metric-card metric-card-a">
                <span>Conversion</span>
                <strong>+38%</strong>
              </div>
              <div className="metric-card metric-card-b">
                <span>Launch pace</span>
                <strong>2.4x</strong>
              </div>
              <div className="preview-lines">
                <i></i>
                <i></i>
                <i></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
