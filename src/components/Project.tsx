import React, { useState } from "react";
import Dialog from '@mui/material/Dialog';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SearchIcon from '@mui/icons-material/Search';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import evCharger from '../assets/images/evbots-ev-charger.webp';
import droneStation from '../assets/images/evbots-drone-station.webp';
import inspectionBot from '../assets/images/evbots-inspection.webp';
import Project1 from '../assets/images/Project1.png';
import p1_2 from '../assets/images/p1_2.jpg';
import p1_3 from '../assets/images/p1_3.png';
import p1_4 from '../assets/images/p1_4.png';

import p2_2 from '../assets/images/p2_2.jpg';
import p2_3 from '../assets/images/p2_3.jpg';
import p2_4 from '../assets/images/p2_4.png';

import Project3 from '../assets/images/Project3.png';
import p3_2 from '../assets/images/p3_2.png';
import p3_3 from '../assets/images/p3_3.jpeg';
import p3_4 from '../assets/images/p3_4.png';

import Project4 from '../assets/images/Project4.png';
import p4_2 from '../assets/images/p4_2.png';
import p4_3 from '../assets/images/p4_3.png';
import p4_4 from '../assets/images/p4_4.png';
import p4_5 from '../assets/images/p4_5.png';

import Project5 from '../assets/images/Project5.png';
import p5_2 from '../assets/images/p5_2.jpg';
import p5_3 from '../assets/images/p5_3.jpg';
import p5_4 from '../assets/images/p5_4.jpg';

import Project6 from '../assets/images/Project6.png';
import p6_2 from '../assets/images/p6_2.png';
import p6_3 from '../assets/images/p6_3.png';

type ProjectData = {
  title: string;
  description: string;
  tags: string[];
  side: 'left' | 'right';
  mediaType: 'image' | 'youtube' | 'none';
  media: string;
  gallery: string[];
  paperLink?: string;
  repoLink?: string;
};

const projects: ProjectData[] = [
{
    "title": "Autonomous Drone Charging & Inspection Platform",
    "description": "Led technical development of an automated drone ground station, integrating synchronized multi-actuator alignment, charging electronics, sensing and control. Contributed to power management, electrical protection, sensor selection and multidisciplinary prototype integration. ",
    "tags": [
      "Actuator Control",
      "Power Electronics",
      "Arduino Opta",
      "Sensor Integration",
      "KiCad"
    ],
    "side": "left",
    "mediaType": "image",
    "media": droneStation,
    "gallery": [
      droneStation
    ]
  },
  {
    "title": "Robotic Vehicle Inspection System",
    "description": "Took ownership of electronics setup and hardware–software integration for a pilot-stage robotic vehicle inspection platform, coordinating sensor and camera interfaces, embedded hardware bring-up and subsystem troubleshooting.",
    "tags": [
      "Embedded Systems",
      "Camera Integration",
      "Mobile Robotics",
      "System Validation"
    ],
    "side": "right",
    "mediaType": "image",
    "media": inspectionBot,
    "gallery": [
      inspectionBot
    ]
  },
  {
    "title": "Autonomous EV Charging Robot",
    "description": "Contributed to integrating a robotic arm, mobile base, perception and docking subsystems for fleet EV charging. Supported system bring-up, timing, calibration, communication and troubleshooting across control and actuation interfaces.",
    "tags": [
      "Robotic Manipulation",
      "Mobile Robotics",
      "RTK-GNSS",
      "System Integration"
    ],
    "side": "left",
    "mediaType": "image",
    "media": evCharger,
    "gallery": [evCharger]
  },
  {
    "title": "Semantic Indoor Navigation in a Home Environment using ROS 2",
    "description": "Built a TurtleBot navigation pipeline in a semi-custom Gazebo home using ROS 2 Humble and Nav2. Converts named destinations into ranked, collision-filtered approach poses and executes fallback goals when needed. All 10 manual simulation trials succeeded; 9 used the top-ranked candidate. Named places are manually configured.",
    "tags": [
      "ROS 2 Humble",
      "Nav2",
      "Gazebo",
      "RViz2",
      "Python",
      "SLAM"
    ],
    "side": "right",
    "mediaType": "youtube",
    "media": "https://www.youtube.com/embed/xDv3p-Wttoc",
    "gallery": [],
    "repoLink": "https://github.com/Med-ha/semantic-indoor-navigation-home-ros2"
  },
  {
    "title": "Perception-Driven Pick-and-Place with ROS 2, MoveIt & Isaac Sim",
    "description": "Rapidly prototyped an end-to-end manipulation pipeline in approximately 40 hours using the SO101 arm. Integrated RGB-D color-based cup detection, MoveIt motion planning, joint-state feedback and Behavior Tree orchestration in Isaac Sim. The demo illustrates approximate end-to-end execution; timing, grasp stability and recovery remain areas for improvement.",
    "tags": [
      "ROS 2 Jazzy",
      "MoveIt 2",
      "Isaac Sim 5.1",
      "RGB-D",
      "Behavior Trees",
      "SO101"
    ],
    "side": "left",
    "mediaType": "youtube",
    "media": "https://www.youtube.com/embed/uHSrcdVAagU",
    "gallery": [],
    "repoLink": "https://github.com/Med-ha/Perception-Driven-Pick-and-Place-with-ROS-2-MoveIt-Isaac-Sim"
  },
  {
    title: 'Electronics for Real-Time Fall Prediction System',
    description: 'Built a multi-sensor fall prediction system combining EEG and accelerometer data to detect instability in subjects. Implemented signal preprocessing and real-time classification. Focused on helping elderly or epileptic patients by alerting caregivers before a fall happens.',
    tags: ['Medical Robotics', 'cEEGrid', 'Motion Sensors', 'OpenBCI'],
    side: 'left',
    mediaType: 'image',
    media: Project1,
    gallery: [p1_2, p1_3, p1_4]
  },
  {
    title: 'Educational Cobot Work Cell for Smart Manufacturing',
    description: 'Designed and implemented an educational work cell integrating a collaborative robot (Cobot), machine vision, and modular fixtures to teach smart manufacturing principles. The system featured a vision-based part recognition module and automated quality control loop. Tailored for academic labs, the work cell emphasized Industry 4.0 readiness, safety, and real-time adaptability.',
    tags: ['Educational Robotics', 'Automated Workcell', 'Quality Control', 'Machine Vision'],
    side: 'right',
    mediaType: 'youtube',
    media: 'https://www.youtube.com/embed/Mf4t9k2MtN8?si=YrTWrUk35r2bfOfr',
    gallery: [p2_2, p2_3, p2_4]
  },
  {
    title: 'Hector SLAM-Based Mobile Robot',
    description: 'Developed and simulated a 2D autonomous mobile robot using Hector SLAM in ROS and Linux for indoor mapping and localization. The robot utilized LiDAR for real-time scan matching, enabling accurate SLAM without odometry. Rviz was used for dynamic visualization of trajectories and occupancy grids. Ideal for low-cost indoor navigation systems and research applications.',
    tags: ['ROS', 'Hector SLAM', 'LiDAR', 'Navigation'],
    side: 'left',
    mediaType: 'image',
    media: Project3,
    gallery: [p3_2, p3_3, p3_4],
    paperLink: 'https://thegrenze.com/download/eyJpdiI6ImdsZy9ib1NVekJCL002aFM1WmpMVmc9PSIsInZhbHVlIjoiUjFPOTMyKzRVUGhxOUdLUDNvZ3VWc281VG9nZEZTUG5QemNWWW1XMWQvcnZ6S3VIZkRTaHJ4QlpXQ2I5cjgwV01HZFVtQzJnOVB4SENvYkdFbkRyM2c9PSIsIm1hYyI6IjlmMjliN2Q1MTdjMTRjYzA4MmVkNjJjY2E4NjgwYWQ4MDNkMDIxMDlkYzIwYmRjMzQzMzk3ODIzZTU0MTViODciLCJ0YWciOiIifQ=='
  },
  {
    title: 'Smart Water Management using IoT',
    description: 'Developed an end-to-end IoT-based Smart Water Management system with ESP32 and sensors for water quality (pH, TDS), tank level (Ultrasonic), and flow rate. Data was visualized via ThingSpeak and real-time alerts were triggered for overflow or contamination. The project targeted urban homes and rural water distribution systems.',
    tags: ['IoT', 'Water Quality Monitoring', 'Smart Living', 'Water Management'],
    side: 'right',
    mediaType: 'image',
    media: Project4,
    gallery: [p4_2, p4_3, p4_4, p4_5],
    paperLink: 'https://easychair.org/publications/preprint/hBfV'
  },
  {
    title: '6DOF Robotic Arm',
    description: 'Built a 6 Degrees-of-Freedom (DOF) industrial-style robotic arm using servo motors for precise joint control, capable of performing tasks like pick-and-place, painting, and welding simulations. The arm was programmed using an Arduino board and wirelessly controlled via a custom Android app over Bluetooth. The app included seven sliders, six for joint control and one for speed, allowing real-time manipulation and angle adjustments for each servo. Ideal for demonstrating industrial automation principles on a compact, low-cost platform.',
    tags: ['Robotic Arm', 'Bluetooth', '6DOF', 'Embedded Systems'],
    side: 'left',
    mediaType: 'youtube',
    media: 'https://www.youtube.com/embed/EDMR5XB4Rbo?si=WCXLI0LN9HMXRFud',
    gallery: [p1_2, p1_3, p1_4]
  },
  {
    title: 'RoboCon 2021 – Theme: “Throwing Arrows into Pots” (Jimo, China)',
    description: 'Competed in ABU RoboCon 2021, an Asia-Pacific International robotics competition, designing autonomous and manual robots inspired by the traditional Chinese archery game of “Throwing Arrows into Pots.” Our team developed high-speed bots capable of object shooting, and inter-bot coordination using embedded controllers and custom actuation mechanisms. Among over 500 participating teams, we proudly ranked 16th All India, showcasing strong innovation in strategy, precision control, and gameplay engineering.',
    tags: ['ABU RoboCon', 'Sem-Autonomous Bots', 'Research', 'Team Anonymous'],
    side: 'right',
    mediaType: 'image',
    media: Project5,
    gallery: [p5_2, p5_3, p5_4]
  },
  {
    title: 'Flipkart Grid 3.0 Robotics Challenge',
    description: 'Participated in the Flipkart Grid 3.0 Robotics Challenge, where we were tasked with solving a real-world warehouse automation problem. We designed a path-following autonomous mobile robot with computer vision for dynamic character recognition.',
    tags: ['Flipkart', 'Warehouse Bots', 'OCR', 'Challenge'],
    side: 'left',
    mediaType: 'youtube',
    media: 'https://www.youtube.com/embed/uakfvGvPMqY?si=KrowujjeYd-30LzQ',
    gallery: [p1_2, p1_3, p1_4]
  },
  {
    title: 'Smart Gate Entry Control System',
    description: 'Designed an automated gate entry system for residential buildings using RFID and a kiosk app for secure access to buildings. The system could track multiple users and log entries in a cloud database, reducing human dependency at security gates.',
    tags: ['Safety', 'RFID', 'Face Recognition', 'IOT'],
    side: 'right',
    mediaType: 'image',
    media: Project6,
    gallery: [p6_2, p6_3]
  }
];

type Gallery = { title: string; images: string[] };
const groups = [
  { id: 'industry', title: 'Industry projects', items: projects.slice(0,3) },
  { id: 'software', title: 'Robotics software', items: projects.slice(3,5) },
  { id: 'earlier', title: 'Research & earlier projects', items: projects.slice(5) }
];

function Project() {
  const [filter,setFilter] = useState('all');
  const [gallery,setGallery] = useState<Gallery | null>(null);
  const [query,setQuery] = useState('');
  const [imageIndex,setImageIndex] = useState(0);
  const search = query.toLowerCase().trim();
  const visibleGroups = groups.filter(group=>filter==='all'||filter===group.id).map(group=>({
    ...group, items:group.items.filter(project=>[project.title,project.description,...project.tags,group.title].join(' ').toLowerCase().includes(search))
  })).filter(group=>group.items.length>0);
  const resultCount=visibleGroups.reduce((total,group)=>total+group.items.length,0);
  const openGallery=(value:Gallery)=>{setImageIndex(0);setGallery(value);};
  const selectTechnology=(tag:string)=>{setFilter('all');setQuery(tag);};
  const moveImage=(step:number)=>{if(gallery) setImageIndex(index=>(index+step+gallery.images.length)%gallery.images.length);};
  return (
    <section className="projects-section section-shell" id="projects">
      <div className="section-heading project-heading">
        <h2>Selected work</h2>
        <div className="project-filters" aria-label="Filter projects">
          {[{id:'all',title:'All projects'},{id:'industry',title:'Industry'},{id:'software',title:'Software'},{id:'earlier',title:'Earlier work'}].map(item=>
            <button type="button" key={item.id} aria-pressed={filter===item.id} onClick={()=>setFilter(item.id)}>{item.title}</button>
          )}
        </div>
      </div>
      <div className="project-search-row">
        <div className="project-search">
          <SearchIcon fontSize="small" aria-hidden="true"/>
          <input type="search" aria-label="Search projects" placeholder="Search projects or technologies…" value={query} onChange={e=>setQuery(e.target.value)}/>
          {query && <button type="button" aria-label="Clear search" onClick={()=>setQuery('')}><CloseIcon fontSize="small"/></button>}
        </div>
        <p className="project-count" aria-live="polite">{resultCount} of {projects.length} projects</p>
      </div>
      {resultCount===0 && <div className="no-results"><p>No projects match your search.</p><button type="button" onClick={()=>{setQuery('');setFilter('all');}}>Reset filters</button></div>}
      {visibleGroups.map(group=>
        <div className={'project-group '+group.id} key={group.id}>
          <h3 className="group-heading">{group.title}</h3>
          <div className="project-grid">
            {group.items.map(project=>
              <article className="work-card" key={project.title}>
                {project.mediaType==='youtube' ? (
                  <div className="work-media">
                    <iframe src={project.media+(project.media.includes('?')?'&':'?')+'rel=0'} loading="lazy" title={project.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  </div>
                ) : project.mediaType==='image' ? (
                  <button className={'work-media image-media'+(project.media===evCharger?' ev-image':'')} type="button" aria-label={'Enlarge '+project.title} onClick={()=>openGallery({title:project.title,images:Array.from(new Set([project.media,...project.gallery]))})}>
                    <img src={project.media} alt={project.title} loading="lazy"/>
                    {(project.media===droneStation||project.media===inspectionBot) && <span className="media-caption">Video still</span>}
                    <span className="enlarge"><OpenInNewIcon fontSize="small"/></span>
                  </button>
                ) : null}
                <div className="work-content">
                  {group.id==='industry' && <div className="project-meta">EV Bots, Inc. · Professional project</div>}
                  {group.id==='software' && <div className="project-meta">2026 · Simulation project</div>}
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="tags">{project.tags.map(tag=><button type="button" className="tag technology-tag" key={tag} title={'Show projects using '+tag} onClick={()=>selectTechnology(tag)}>{tag}</button>)}</div>
                  <div className="project-links">
                    {project.repoLink && <a href={project.repoLink} target="_blank" rel="noreferrer">Source code <OpenInNewIcon fontSize="inherit"/></a>}
                    {project.paperLink && <a href={project.paperLink} target="_blank" rel="noreferrer">Published paper <OpenInNewIcon fontSize="inherit"/></a>}
                    {project.mediaType==='youtube' && <a href={project.media.replace('/embed/','/watch?v=').replace(/\?si=/,'&si=')} target="_blank" rel="noreferrer">Watch demo <OpenInNewIcon fontSize="inherit"/></a>}
                    {project.mediaType==='youtube' && project.gallery.length>0 && <button type="button" onClick={()=>openGallery({title:project.title,images:project.gallery})}>Project images</button>}
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      )}
      <Dialog open={gallery!==null} onClose={()=>setGallery(null)} maxWidth="lg" fullWidth aria-labelledby="gallery-title" PaperProps={{className:'gallery-dialog',onKeyDown:(e:React.KeyboardEvent)=>{
        if(e.key==='ArrowLeft'){e.preventDefault();moveImage(-1);}
        if(e.key==='ArrowRight'){e.preventDefault();moveImage(1);}
      }}}>
        <div className="gallery-header"><h2 id="gallery-title">{gallery?.title}</h2><button type="button" aria-label="Close gallery" onClick={()=>setGallery(null)}><CloseIcon/></button></div>
        {gallery && <div className="gallery-carousel">
          <div className="gallery-images"><img key={gallery.images[imageIndex]} src={gallery.images[imageIndex]} alt={gallery.title+' — image '+(imageIndex+1)}/></div>
          {gallery.images.length>1 && <>
            <div className="gallery-controls">
              <button type="button" aria-label="Previous image" onClick={()=>moveImage(-1)}><ChevronLeftIcon/></button>
              <span aria-live="polite">{imageIndex+1} / {gallery.images.length}</span>
              <button type="button" aria-label="Next image" onClick={()=>moveImage(1)}><ChevronRightIcon/></button>
            </div>
            <div className="gallery-thumbnails">{gallery.images.map((img,i)=><button key={img} type="button" aria-label={'View image '+(i+1)} aria-pressed={i===imageIndex} onClick={()=>setImageIndex(i)}><img src={img} alt=""/></button>)}</div>
          </>}
        </div>}
      </Dialog>
    </section>
  );
}

export default Project;
