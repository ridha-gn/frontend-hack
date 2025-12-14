import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import ChatInterface from "./components/ChatInterface";
import GameEmbed from "./components/GameEmbed";
import Resources from "./components/Resources";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="header-content">
            <h1 className="logo">Heartbeat</h1>
            <p className="tagline">Your postpartum wellness companion</p>
          </div>
        </header>

        <nav className="nav">
          <Link
            to="/"
            className="nav-link"
            onClick={() => setCurrentPage("dashboard")}
          >
            Dashboard
          </Link>
          <Link
            to="/chat"
            className="nav-link"
            onClick={() => setCurrentPage("chat")}
          >
            AI Support
          </Link>
          <Link
            to="/game"
            className="nav-link"
            onClick={() => setCurrentPage("game")}
          >
            Awareness Game
          </Link>
          <Link
            to="/resources"
            className="nav-link"
            onClick={() => setCurrentPage("resources")}
          >
            Resources
          </Link>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<ChatInterface />} />
            <Route path="/game" element={<GameEmbed />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>Heartbeat - Supporting postpartum mental wellbeing</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
