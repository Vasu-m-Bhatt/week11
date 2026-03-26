import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [editingPost, setEditingPost] = useState(null);

  // 🔥 fetch posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // 🔥 delete post
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: {
          Authorization: token,
        },
      });

      alert("Deleted ✅");
      fetchPosts(); // refresh list
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
  <div className="container">
    <h1>All Posts 🔥</h1>

    {posts.map((p) => (
      <div className="card" key={p._id}>
        <h3>{p.title}</h3>
        <p>{p.content}</p>

        <button
          className="btn-edit"
          onClick={() => setEditingPost(p)}
        >
          Edit ✏️
        </button>

        <button
          className="btn-delete"
          onClick={() => handleDelete(p._id)}
        >
          Delete ❌
        </button>
      </div>
    ))}
  </div>
);
}

export default Home;