import './Map.css';

function Map() {
  return (
    <section className="map">
      <div className="container">
        <div className="map-shell">
          <div className="map-content">
            <span className="eyebrow">Visit</span>
            <h2>Find Us</h2>
            <p>Drop by our office for a free consultation or reach out directly through the contact form.</p>
          </div>
          <div className="ratio ratio-16x9">
            <iframe
              src="https://www.google.com/maps/embed?pb=delhi"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Map;
