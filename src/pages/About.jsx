import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <div className="about-container">
      <img
        src="/about-page.png"   // ✅ served from public folder
        alt="About Adi's Cafe"
        className="about-full"
      />
    </div>
  );
}
