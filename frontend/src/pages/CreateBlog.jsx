
import { useState } from "react";
import API from "../services/api";

function CreateBlog() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBlog = {
  title: title,
  category: category,
  author: author,
  image: image.trim(),
  content: content
};

console.log("IMAGE URL:", image);
console.log("BLOG DATA:", newBlog);

    try {
      setLoading(true);

      const response = await API.post("/", newBlog);

      alert("Blog created successfully!");

      console.log("Created Blog:", response.data);

      setTitle("");
      setCategory("");
      setContent("");
      setAuthor("");
      setImage("");

    } catch (error) {
      console.error("Error creating blog:", error);

      alert(
        error.response?.data?.message ||
        "Failed to create blog. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-blog-container">
      <h1>Create a New Blog</h1>
      <p>Share your thoughts and stories with the world.</p>

      <form onSubmit={handleSubmit} className="create-blog-form">

        <label>Author Name</label>
        <input
          type="text"
          placeholder="Enter author name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <label>Blog Image URL</label>

<input
  type="text"
  placeholder="Paste image URL here"
  value={image}
  onChange={(e) => setImage(e.target.value)}
/>

        {image.trim() && (
          <div style={{ margin: "15px 0" }}>
            <p>Image Preview:</p>
            <img
              src={image.trim()}
              alt="Blog preview"
              style={{
                width: "250px",
                maxHeight: "180px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              onLoad={(e) => {
                e.currentTarget.style.display = "block";
              }}
            />
          </div>
        )}

        <label>Blog Title</label>
        <input
          type="text"
          placeholder="Enter your blog title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Category</label>
        <input
          type="text"
          placeholder="Enter category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <label>Blog Content</label>
        <textarea
          placeholder="Write your blog here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="8"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Publishing..." : "Publish Blog"}
        </button>

      </form>
    </div>
  );
}

export default CreateBlog;
