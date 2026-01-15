import React from "react";
// import logo from "../assets/SwiftKeys.svg";
import logo from "../../assets/SwiftKeys.svg";
import "./Landing.css";

const Landing: React.FC = () => {
  return (
    <main className="hero">
      <img src={logo} className="icon" alt="Swift Keys logo" />
      <div className="card">
        <div className="brand">
          <div>
            <h1>Swift Keys</h1>
            <p className="muted">We can build it. Swiftly.</p>
          </div>
        </div>

        <p className="lead">We can build you application. Swiftly.</p>

        <div className="actions">
          <a className="btn primary" href="#">
            Get Started
          </a>
          <a className="btn ghost" href="#">
            Read Docs
          </a>
        </div>

        <ul className="features">
          <li>Beautiful, minimal UI</li>
          <li>Cross-platform friendly</li>
          <li>Quick setup and custom shortcuts</li>
        </ul>
      </div>
    </main>
  );
};

export default Landing;
