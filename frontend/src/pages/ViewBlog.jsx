
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

function ViewBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        // Correct API URL
        const response = await API.get(`/${id}`);

        setBlog(response.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError("Blog not found!");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <h2>Loading blog...</h2>;
  }

  if (error || !blog) {
    return <h2>{error || "Blog not found!"}</h2>;
  }

  return (
    <div className="view-blog-container">

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="view-blog-image"
        />
      )}

      <h1>{blog.title}</h1>

      {blog.category && (
        <p className="blog-category">
          Category: {blog.category}
        </p>
      )}

      <p>Author: {blog.author || "Anonymous"}</p>

      <p>
        Published: {
          blog.createdAt
            ? new Date(blog.createdAt).toLocaleDateString()
            : "Date unavailable"
        }
      </p>

      <div className="blog-content">
        {blog.content}
      </div>

      <button onClick={() => navigate(`/edit-blog/${blog._id}`)}>
        Edit Blog
      </button>

    </div>
  );
}

export default ViewBlog;
