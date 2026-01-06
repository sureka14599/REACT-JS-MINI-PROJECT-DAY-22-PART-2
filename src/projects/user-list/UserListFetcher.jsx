import React, { useEffect, useState } from "react";
import "./UserListFetcher.css";

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function UserListFetcher() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setStatus("loading");
      setError("");
      const res = await fetch(USERS_URL);
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await res.json();
      setUsers(data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="ulf-container">
      <div className="ulf-header">
        <button onClick={fetchUsers} disabled={status === "loading"}>
          {status === "loading" ? "Refreshing..." : "Refresh Users"}
        </button>
        {status === "loading" && (
          <span className="ulf-status ulf-status-loading">
            Loading users...
          </span>
        )}
        {status === "error" && (
          <span className="ulf-status ulf-status-error">{error}</span>
        )}
      </div>

      <div className="ulf-list">
        {status === "success" && users.length === 0 && (
          <p className="ulf-empty">No users found.</p>
        )}

        {status === "success" &&
          users.map((user) => (
            <article key={user.id} className="ulf-item">
              <h3>{user.name}</h3>
              <p>@{user.username}</p>
              <p>{user.email}</p>
              <p>
                {user.address.street}, {user.address.city}
              </p>
              <p className="ulf-company">{user.company?.name}</p>
            </article>
          ))}
      </div>
    </div>
  );
}

export default UserListFetcher;
