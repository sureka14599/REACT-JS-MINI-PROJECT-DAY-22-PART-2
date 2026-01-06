import React from "react";
import UserListFetcher from "./projects/user-list/UserListFetcher.jsx";
import PostViewer from "./projects/post-viewer/PostViewer.jsx";
import WeatherInfoApp from "./projects/weather-info/WeatherInfoApp.jsx";
import GitHubProfileFinder from "./projects/github-profile/GitHubProfileFinder.jsx";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">Mini Projects Day 22</h1>

      <section className="card">
        <h2>User List Fetcher</h2>
        <UserListFetcher />
      </section>

      <section className="card">
        <h2>Post Viewer</h2>
        <PostViewer />
      </section>

      <section className="card">
        <h2>Weather Info App</h2>
        <WeatherInfoApp />
      </section>

      <section className="card">
        <h2>GitHub Profile Finder</h2>
        <GitHubProfileFinder />
      </section>
    </div>
  );
}

export default App;
