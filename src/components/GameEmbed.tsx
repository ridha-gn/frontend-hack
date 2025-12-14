import React from "react";

const GAME_URL = "https://your-game-url.azurestaticapps.net";

const GameEmbed: React.FC = () => {
  return (
    <div className="game-embed">
      <h2>Digital Tether - Awareness Game</h2>
      <p className="game-description">
        Experience the tension between digital distractions and real-world
        presence as a new parent. Play as a support partner learning to balance
        digital demands with being truly present.
      </p>

      <div className="game-info">
        <div className="info-card">
          <h3>Duration</h3>
          <p>5-7 minutes</p>
        </div>
        <div className="info-card">
          <h3>Goal</h3>
          <p>Learn about digital boundaries</p>
        </div>
        <div className="info-card">
          <h3>Device</h3>
          <p>Works on mobile & desktop</p>
        </div>
      </div>

      <div className="game-container">
        {GAME_URL.includes("your-game-url") ? (
          <div className="game-placeholder">
            <h3>Game Loading...</h3>
            <p>The awareness game will appear here once deployed.</p>
            <p className="tech-note">
              <strong>For developers:</strong> Update the GAME_URL constant in
              GameEmbed.tsx with your deployed game URL from Azure Static Web
              Apps.
            </p>
          </div>
        ) : (
          <iframe
            src={GAME_URL}
            title="Digital Tether Game"
            className="game-iframe"
            allowFullScreen
          />
        )}
      </div>

      <div className="game-learning">
        <h3>What You'll Learn</h3>
        <ul>
          <li>How digital distractions impact emotional availability</li>
          <li>The opportunity cost of every notification</li>
          <li>Being present is an active choice requiring boundaries</li>
          <li>Small digital choices create big relationship impacts</li>
        </ul>
      </div>
    </div>
  );
};

export default GameEmbed;
