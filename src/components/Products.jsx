import { productsData } from '../data/productsData';
import './Products.css';

function Products() {
  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Ready to launch</span>
          <h2>Productized offers with clear scope and fast starts.</h2>
        </div>
        <div className="row gy-4">
          {productsData.map(product => (
            <div key={product.id} className="col-md-6 col-lg-4">
              <div className="product-card h-100 d-flex flex-column shadow-sm">
                <img src={product.image} alt={product.name} width="300" height="200" loading="lazy" className="img-fluid" />
                <div className="card-body d-flex flex-column p-4">
                  <h3>{product.name}</h3>
                  <p className="flex-grow-1">{product.description}</p>
                  <span className="price">{product.price}</span>
                  <button className="btn btn-primary mt-3">Buy Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
