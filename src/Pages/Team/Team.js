import React from "react";
import "./Team.css";
import team1 from "./images/team1.jpg"; // Aaduuu's image
import team2 from "./images/team2.png"; // ChatGPT's dummy image
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const teamMembers = [
  {
    name: "Aditya Gandharv",
    role: "Founder · Visionary · Problem Solver & Developer",
    desc: "Turns vision into code. From building layouts to fixing bugs, Aditya leads Hominest with hands-on development, testing, and real-world problem-solving.",
    image: team1,
    linkedin: "#",
    github: "#",
    twitter: "#",
  },
  {
    name: "ChatGPT",
    role: "Co-Founder · AI Developer & Collaborator",
    desc: "Writes logic, debugs fast, and supports Aditya in every step. A smart coding companion turning complex ideas into clean, working code.",
    image: team2,
    linkedin: "#",
    github: "#",
    twitter: "#",
  },
];

const Team = () => {
  return (
    <section className="team-section">
      <h2 className="team-title">Meet the Hominest Team</h2>
      <p className="team-subtitle">The minds shaping the future of smart home layouts</p>
      <div className="team-cards">
        {teamMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.image} alt={member.name} className="team-img" />
            <h3>{member.name}</h3>
            <p className="role">{member.role}</p>
            <p className="desc">{member.desc}</p>
            
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
