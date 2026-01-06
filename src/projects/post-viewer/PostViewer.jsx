import React, { useState } from "react";
import "./PostViewer.css";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

function PostViewer() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  const fetchPostsThunk = async () => {
    try {
      setStatus("loading");
      setError("");
      const res = await fetch(POSTS_URL);
      if (!res.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data = await res.json();
      setPosts(data.slice(0, 20));
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="pv-container">
      <div className="pv-header">
        <button onClick={fetchPostsThunk} disabled={status === "loading"}>
          {status === "loading" ? "Loading..." : "Load Posts"}
        </button>
        {status === "loading" && (
          <span className="pv-status pv-status-loading">
            Fetching post titles...
          </span>
        )}
        {status === "error" && (
          <span className="pv-status pv-status-error">{error}</span>
        )}
      </div>

      {status === "success" && posts.length > 0 && (
        <ul className="pv-list">
          {posts.map((post) => (
            <li key={post.id} className="pv-item">
              {post.title}
            </li>
          ))}
        </ul>
      )}

      {status === "success" && posts.length === 0 && (
        <p className="pv-empty">No posts loaded yet.</p>
      )}
    </div>
  );
}

export default PostViewer;
