import { Link, useParams } from "react-router-dom";
import { posts } from "../data/posts";

export default function BlogDetail() {
  const { id } = useParams();
  const post = posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <section className="py-5 text-center">
        <div className="container py-5">
          <i className="bi bi-file-earmark-x fs-1 text-muted"></i>
          <h3 className="mt-3">Article Not Found</h3>
          <Link
            to={{ pathname: "/", hash: "#blog" }}
            className="btn btn-primary rounded-pill mt-3"
          >
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const otherPosts = posts.filter((p) => p.id !== post.id);

  return (
    <section className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <Link
              to={{ pathname: "/", hash: "#blog" }}
              className="btn btn-sm btn-outline-secondary rounded-pill mb-4"
            >
              <i className="bi bi-arrow-left me-1"></i> Back to Blog
            </Link>

            <div className="camit-surface overflow-hidden shadow-sm">
              <img
                src={post.img}
                alt={post.alt}
                className="w-100"
                style={{ maxHeight: "380px", objectFit: "cover" }}
              />

              <div className="p-4 p-md-5">
                <span className="blog-category">{post.category}</span>
                <h1 className="fw-bold mt-2 mb-3">{post.title}</h1>

                <div className="d-flex flex-wrap gap-3 text-muted small pb-4 mb-4 border-bottom">
                  <span>
                    <i className="bi bi-person-fill text-primary me-1"></i>
                    {post.author}
                  </span>
                  <span>
                    <i className="bi bi-calendar3 text-primary me-1"></i>
                    {post.date}
                  </span>
                  <span>
                    <i className="bi bi-clock text-primary me-1"></i>
                    {post.readTime}
                  </span>
                </div>

                {post.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="mb-3"
                    style={{ lineHeight: 1.8, fontSize: "1.02rem" }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {otherPosts.length > 0 && (
              <div className="mt-5">
                <h5 className="fw-bold mb-3">More Articles</h5>
                <div className="row g-3">
                  {otherPosts.map((other) => (
                    <div className="col-md-6" key={other.id}>
                      <Link
                        to={`/blog/${other.id}`}
                        className="text-decoration-none text-reset"
                      >
                        <div className="camit-surface p-3 h-100 shadow-sm">
                          <span className="blog-category">{other.category}</span>
                          <h6 className="fw-bold mb-1">{other.title}</h6>
                          <small className="text-muted">
                            {other.author} · {other.readTime}
                          </small>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}