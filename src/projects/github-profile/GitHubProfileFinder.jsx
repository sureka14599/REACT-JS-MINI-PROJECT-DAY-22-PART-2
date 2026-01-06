import React, { useState } from "react";
import "./GitHubProfileFinder.css";

const GITHUB_USER_URL = "https://api.github.com/users";

function GitHubProfileFinder() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(null);

  const fetchProfile = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    try {
      setStatus("loading");
      setError("");
      setProfile(null);

      const res = await fetch(`${GITHUB_USER_URL}/${username}`);
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error("User not found");
        }
        throw new Error("Failed to fetch profile");
      }
      const data = await res.json();
      setProfile({
        avatarUrl: data.avatar_url,
        name: data.name || data.login,
        login: data.login,
        htmlUrl: data.html_url,
        publicRepos: data.public_repos,
        followers: data.followers,
        following: data.following,
      });
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="gh-container">
      <form onSubmit={fetchProfile} className="gh-form">
        <input
          type="text"
          value={username}
          placeholder="Enter GitHub username (e.g. gaearon)"
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Searching..." : "Find Profile"}
        </button>
      </form>

      {status === "loading" && (
        <p className="gh-status gh-status-loading">Loading profile...</p>
      )}
      {status === "error" && (
        <p className="gh-status gh-status-error">{error}</p>
      )}

      {status === "success" && profile && (
        <div className="gh-profile">
          <div className="gh-header">
            <img
              src={profile.avatarUrl}
              alt={profile.login}
              className="gh-avatar"
            />
            <div>
              <h3>{profile.name}</h3>
              <a
                href={profile.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="gh-link"
              >
                @{profile.login}
              </a>
            </div>
          </div>
          <div className="gh-stats">
            <div>
              <span className="gh-label">Repos</span>
              <span className="gh-value">{profile.publicRepos}</span>
            </div>
            <div>
              <span className="gh-label">Followers</span>
              <span className="gh-value">{profile.followers}</span>
            </div>
            <div>
              <span className="gh-label">Following</span>
              <span className="gh-value">{profile.following}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GitHubProfileFinder;
