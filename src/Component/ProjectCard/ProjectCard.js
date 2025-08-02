// src/components/ProjectCard.jsx
import React from "react";
import { FaRulerCombined, FaCalendarAlt, FaClipboardCheck, FaHome } from "react-icons/fa";
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <div className="project-header">
        <h2>{project.name}</h2>
        <span className={`status-badge ${project.status.toLowerCase()}`}>{project.status}</span>
      </div>

      <div className="project-details">
        <p><FaHome className="icon" /> Type: {project.layoutType}</p>
        <p><FaRulerCombined className="icon" /> Size: {project.sqFt} sq.ft</p>
        <p><FaCalendarAlt className="icon" /> Created: {project.createdAt}</p>
        <p><FaClipboardCheck className="icon" /> Project ID: {project.id}</p>
      </div>

      <div className="project-actions">
        <button className="view-btn">View Project</button>
      </div>
    </div>
  );
};

export default ProjectCard;
