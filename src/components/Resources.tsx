import React from "react";

const Resources: React.FC = () => {
  return (
    <div className="resources">
      <h2>Support Resources</h2>
      <p className="resources-intro">
        You're not alone. Here are trusted resources for postpartum support and
        mental wellbeing.
      </p>

      <div className="resource-section crisis">
        <h3>Immediate Help</h3>
        <div className="resource-card urgent">
          <h4>Crisis Hotlines</h4>
          <ul>
            <li>
              <strong>National Suicide Prevention:</strong> 988 (US)
            </li>
            <li>
              <strong>Postpartum Support International:</strong> 1-800-944-4773
            </li>
            <li>
              <strong>Crisis Text Line:</strong> Text "HELLO" to 741741
            </li>
          </ul>
          <p className="note">Available 24/7 - Free and confidential</p>
        </div>
      </div>

      <div className="resource-section">
        <h3>Postpartum Support</h3>

        <div className="resource-card">
          <h4>Postpartum Support International (PSI)</h4>
          <p>
            World's largest organization dedicated to postpartum mental health.
          </p>
          <a
            href="https://www.postpartum.net"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website
          </a>
        </div>

        <div className="resource-card">
          <h4>2020 Mom</h4>
          <p>Online support groups and resources for maternal mental health.</p>
          <a
            href="https://www.2020mom.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Website
          </a>
        </div>
      </div>

      <div className="resource-section">
        <h3>Self-Care Strategies</h3>

        <div className="tips-grid">
          <div className="tip-card">
            <h4>Sleep When Baby Sleeps</h4>
            <p>
              Rest is not a luxury—it's essential for recovery and mental
              health.
            </p>
          </div>

          <div className="tip-card">
            <h4>Talk About It</h4>
            <p>
              Share your feelings with trusted friends, family, or
              professionals.
            </p>
          </div>

          <div className="tip-card">
            <h4>Gentle Movement</h4>
            <p>Even a 10-minute walk can boost mood and energy.</p>
          </div>

          <div className="tip-card">
            <h4>Nourish Yourself</h4>
            <p>Eating regularly helps stabilize mood and energy.</p>
          </div>

          <div className="tip-card">
            <h4>Digital Boundaries</h4>
            <p>It's okay to turn off notifications and be present.</p>
          </div>

          <div className="tip-card">
            <h4>Ask for Help</h4>
            <p>Accepting support is strength, not weakness.</p>
          </div>
        </div>
      </div>

      <div className="important-note">
        <h3>Important</h3>
        <p>
          Heartbeat is a wellness companion, not a substitute for professional
          medical care. If you're experiencing symptoms of postpartum depression
          or anxiety, please reach out to a healthcare provider. You deserve
          support and treatment is available.
        </p>
      </div>
    </div>
  );
};

export default Resources;
