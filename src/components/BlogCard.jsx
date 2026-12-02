import { Link } from "react-router-dom";

export default function BlogCard({ post }) {
  return (
    <div className="col-md-4">
      <Link
        to={`/blog/${post.id}`}
        className="text-decoration-none text-reset d-block h-100"
      >
        <div className="blog-card h-100">
          <div className="blog-thumb overflow-hidden">
            <img src={post.img} alt={post.alt} className="w-100" />
          </div>
          <div className="blog-body">
            <span className="blog-category">{post.category}</span>
            <h5 className="blog-title">{post.title}</h5>
            <p className="blog-excerpt">{post.excerpt}</p>
            <div className="mt-2 mb-3">
              <span className="small fw-semibold text-primary">
                Read Full Article <i className="bi bi-arrow-right ms-1"></i>
              </span>
            </div>
            <div className="blog-meta">
              <span>
                <i className="bi bi-person-fill"></i> {post.author}
              </span>
              <span>
                <i className="bi bi-clock"></i> {post.readTime}
              </span>
              <span className="text-muted small">{post.date}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}