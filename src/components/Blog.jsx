import { blogData } from '../data/blogData';
import './Blog.css';

function Blog() {
  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Insights</span>
          <h2>Latest Blog Posts</h2>
        </div>
        <div className="row gy-4">
          {blogData.map(post => (
            <div key={post.id} className="col-md-6 col-lg-4">
              <div className="blog-card h-100">
                <img src={post.image} alt={post.title} width="300" height="200" loading="lazy" className="img-fluid" />
                <div className="p-4 d-flex flex-column h-100">
                  <h3>{post.title}</h3>
                  <p className="flex-grow-1">{post.excerpt}</p>
                  <span className="date mb-3">{post.date}</span>
                  <a href="#" className="read-more mt-auto">Read More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;
