import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateBlog from "./pages/CreateBlog";
import MyBlogs from "./pages/MyBlogs";
import ViewBlog from "./pages/ViewBlog";
import EditBlog from "./pages/EditBlog";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create-blogs" element={<CreateBlog />} />
        <Route path="/my-blogs" element={<MyBlogs />} />
        <Route path="/view-blog/:id" element={<ViewBlog />} />
        <Route path="/edit-blog/:id" element={<EditBlog />} />
        

      </Routes>
      <Footer/>
      

    </>
  );
}

export default App;