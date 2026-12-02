import BlogCard from './BlogCard'
import { posts } from '../data/posts'

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">
            From the <span className="text-gradient">Blog</span>
          </h2>
          <p className="section-subtitle">Tips, tutorials, and insights to accelerate your learning journey.</p>
        </div>
        <div className="row g-4">
          {posts.map((p) => (
            <BlogCard key={p.id} post={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
