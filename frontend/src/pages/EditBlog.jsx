
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];
    const blog = blogs.find((item) => item.id === Number(id));

    if (blog) {
      setTitle(blog.title);
      setCategory(blog.category);
      setContent(blog.content);
    }
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

    const updatedBlogs = blogs.map((blog) =>
      blog.id === Number(id)
        ? { ...blog, title, category, content }
        : blog
    );

    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    alert("Blog updated successfully!");

    navigate("/my-blogs");
  };

  return (
    <div className="create-blog-container">
      <h1>Edit Blog</h1>

      <form onSubmit={handleUpdate} className="create-blog-form">
        <label>Blog Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <label>Blog Content</label>
        <textarea
          rows="8"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />

        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
}

export default EditBlog;
