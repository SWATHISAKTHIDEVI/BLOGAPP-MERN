
import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="blog-card">
      <img
        src={blog.image}
        alt={blog.title}
        className="blog-image"
      />

      <div className="blog-info">
        <span className="category">
          {blog.category}
        </span>

        <h2>{blog.title}</h2>

        <p className="blog-description">
          {blog.content.substring(0, 110)}...
        </p>

        <div className="blog-meta">
          <span>By {blog.author}</span>
          <span>{blog.date}</span>
        </div>

        <Link to={`/blog/${blog.id}`} className="read-more">
          Read More →
        </Link>
      </div>
    </div>
  );
}

export default BlogCard;
