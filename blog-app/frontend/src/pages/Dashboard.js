import { useState } from "react";
import axios from "axios";

function Dashboard() {
  const [form, setForm] = useState({ title: "", content: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/posts",
        form,
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Post created 🚀");
    } catch (err) {
      console.log(err);
      alert("Error creating post");
    }
  };

  return (
  <div className="container">
    <h1>Create Post</h1>

    <form onSubmit={handleSubmit}>
      <input placeholder="Title" onChange={(e) =>
        setForm({ ...form, title: e.target.value })
      } />

      <textarea placeholder="Content" onChange={(e) =>
        setForm({ ...form, content: e.target.value })
      } />

      <button className="btn-primary" type="submit">
        Post 🚀
      </button>
    </form>
  </div>
);
   
}

export default Dashboard;