
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await API.get("/");
      setBlogs(response.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    blog.title?.toLowerCase().includes(search.toLowerCase()) ||
    blog.content?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">

      {/* Welcome Section */}
      <section className="hero">
        <p className="hero-small">WELCOME TO BLOGAPP</p>

        <h1>
          Stories that <span>inspire you.</span>
        </h1>

        <p className="hero-text">
          Discover amazing stories, share your thoughts,
          and connect with ideas that matter.
          Your words have the power to inspire someone.
        </p>

        <Link to="/create-blogs" className="hero-button">
          Start Writing
        </Link>
      </section>

      {/* Latest Blogs Section */}
      <section className="blogs-section">

        <div className="section-heading">
          <div>
            <p className="hero-small">EXPLORE OUR CONTENT</p>
            <h2>Latest Stories</h2>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="no-results">Loading stories...</p>
        ) : filteredBlogs.length === 0 ? (
          <p className="no-results">
            No stories found. Be the first to share one!
          </p>
        ) : (

          <div className="blog-grid">

            {filteredBlogs.map((blog) => (

              <div className="blog-card" key={blog._id}>

                {/* Blog Image */}
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="blog-card-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

                {/* Blog Information */}
                <div className="blog-info">

                  <span className="category">
                    {blog.category || "Blog Story"}
                  </span>

                  <h2>{blog.title}</h2>

                  <p className="blog-description">
                    {blog.content?.length > 150
                      ? blog.content.substring(0, 150) + "..."
                      : blog.content}
                  </p>

                  <div className="blog-meta">
                    <span>
                      By {blog.author || "Anonymous"}
                    </span>

                    <span>
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : ""}
                    </span>
                  </div>

                  <Link
                    to={`/view-blog/${blog._id}`}
                    className="read-more"
                  >
                    Read More →
                  </Link>

                </div>
              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Home;
