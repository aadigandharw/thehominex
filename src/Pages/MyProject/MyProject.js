// src/pages/MyProjects.jsx
import React from "react";
import myProjects from "../../data/ProjectsData/Project-Data";
import ProjectCard from "../../Component/ProjectCard/ProjectCard";
import "./MyProject.css";

const MyProjects = () => {
  return (
    <div className="my-projects-container">
      <h1 className="my-projects-title">My Projects</h1>

      <div className="project-grid">
        {myProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default MyProjects;
