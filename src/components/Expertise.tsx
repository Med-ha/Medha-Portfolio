import React from 'react';
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRobot, faCode, faMicrochip, faCube, faScrewdriver, faStar } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';

const skills = [
  {
    category: 'Robotics Stack',
    icon: faRobot,
    tools: ['ROS 1 / ROS 2', 'Nav2', 'MoveIt 2', 'SLAM', 'Localization', 'Sensor Fusion', 'Motion Planning', 'RTK-GNSS']
  },
  {
    category: 'Programming',
    icon: faCode,
    tools: ['Python', 'C/C++', 'Embedded C', 'MATLAB']
  },
  {
    category: 'Embedded + Hardware',
    icon: faMicrochip,
    tools: ['Arduino', 'Arduino Opta', 'ESP32', 'NVIDIA Jetson', 'Raspberry Pi', 'CAN', 'UART', 'SPI', 'I²C', 'Ethernet']
  },
  {
    category: 'CAD + Simulation',
    icon: faCube,
    tools: ['SolidWorks', 'Inventor Professional', 'KiCad', 'Isaac Sim', 'Gazebo', 'RViz']
  },
  {
    category: 'Mechatronics & Research',
    icon: faScrewdriver,
    tools: ['Motor Control', 'Actuator Coordination', 'Power Electronics', 'Sensor Integration', 'KUKA', 'Prototyping', 'System Validation']
  },
  {
    category: 'Engineering & Leadership',
    icon: faStar,
    tools: ['Technical Leadership', 'Systems Integration', 'BOM Development', 'Troubleshooting', 'Technical Documentation']
  }
];

function Expertise() {
  return (
    <div className="skills-section" id="expertise">
      <h1>Skills & Tools</h1>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <FontAwesomeIcon icon={skill.icon} className="skill-icon" />
            <h3>{skill.category}</h3>
            <div className="chip-group">
              {skill.tools.map((tool, i) => (
                <Chip key={i} label={tool} className="skill-chip" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Expertise;