import React from 'react';
const roles = [
  {
    "date": "Oct. 2025 - Present",
    "title": "Robotics Software Engineer",
    "company": "EV Bots, Inc., Chattanooga, TN",
    "description": "Lead technical development of an autonomous drone charging platform, integrating alignment, sensing and charging subsystems. Design synchronized multi-actuator positioning mechanisms and own electronics and hardware–software integration for a pilot-stage vehicle inspection robot. Contribute to robotic arm, mobile base and docking integration for EV charging, and troubleshoot perception, control and actuation interfaces."
  },
  {
    "date": "Feb. 2024 - Mar. 2025",
    "title": "Teaching Assistant",
    "company": "Drexel University, Philadelphia, PA",
    "description": "Senior Design, Fluid Systems, Renewable Energy, Graphical Communication (CAD), C++ Programming and Arduino"
  },
  {
    "date": "Jun. 2024 - Dec. 2024",
    "title": "Software Engineer Intern",
    "company": "Raptor Defense Company, Philadelphia, PA",
    "description": "Embedded Software, Navigation Systems, Research"
  },
  {
    "date": "May 2024 - Sept. 2024",
    "title": "Graduate Research Assistant",
    "company": "Drexel University, Philadelphia, PA",
    "description": "Industrial Manufacturing Workcell, ROS2, 2D IFM, 6-DOF Robot, Educational Research"
  },
  {
    "date": "Apr. 2022 - Aug. 2023",
    "title": "Embedded Systems Intern",
    "company": "H3 Sciences, Pune, India",
    "description": "IOT Systems, Product Development, Circuit and CAD Design"
  },
  {
    "date": "Oct. 2021 - Mar. 2022",
    "title": "Jr. Robotics Engineer- SW/HW (Intern)",
    "company": "GTQ Defence Systems, Pune, India",
    "description": "Embedded Systems, Robot Design, NVIDIA Jetson"
  }
];
function Timeline() {
  return <section className="section-shell" id="history">
    <h2 className="section-title">Experience</h2>
    <div className="career-list">{roles.map(role=><article className="career-row" key={role.title}>
      <div className="career-date">{role.date}</div>
      <div className="career-info"><h3>{role.title}</h3><h4>{role.company}</h4><p>{role.description}</p></div>
    </article>)}</div>
  </section>;
}
export default Timeline;
