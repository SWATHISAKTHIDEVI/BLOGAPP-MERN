
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MyBlogs() {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedBlogs = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(savedBlogs);
  }, []);

  const deleteBlog = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      const updatedBlogs = blogs.filter(
        (blog) => blog.id !== id
      );

      setBlogs(updatedBlogs);
      localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    }
  };

  return (
    <div className="my-blogs-container">
      <h1>My Blogs</h1>
      <p>Manage all your published blogs here.</p>

      {blogs.length === 0 ? (
        <div className="empty-blogs">
          <h3>No blogs created yet!</h3>
          <button onClick={() => navigate("/create-blog")}>
            Create Your First Blog
          </button>
        </div>
      ) : (
        <div className="my-blogs-list">
          {blogs.map((blog) => (
            <div className="my-blog-card" key={blog.id}>

              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="blog-image"
                />
              )}

              <h2>{blog.title}</h2>

              <p>Category: {blog.category}</p>
              <p>Author: {blog.author || "Anonymous"}</p>
              <p>Published: {blog.date || "Date unavailable"}</p>

              <p>
                {blog.content.substring(0, 150)}...
              </p>

              <div className="blog-actions">
                <button
                  onClick={() => navigate(`/view-blog/${blog.id}`)}
                >
                  View Blog
                </button>

                <button
                  onClick={() => navigate(`/edit-blog/${blog.id}`)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteBlog(blog.id)}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBlogs;
