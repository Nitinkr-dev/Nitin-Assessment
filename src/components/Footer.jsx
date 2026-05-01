import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div className="footer-section">
              <h3>My Website</h3>
              <p>Your trusted partner for services and products.</p>
            </div>
          </div>
          <div className="col">
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul className="list-unstyled mb-0">
                <li><a href="#hero">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#products">Products</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="col">
            <div className="footer-section">
              <h4>Follow Us</h4>
              <ul className="list-unstyled mb-0">
                <li><a href="#">Facebook</a></li>
                <li><a href="#">Twitter</a></li>
                <li><a href="#">Instagram</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom text-center mt-4">
          <p>&copy; 2023 My Website. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
