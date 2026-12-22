import React,{useState} from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import myPhoto from '../assets/images/Medha1.jpeg';
import evtol from '../assets/images/event-evtol-2026.webp';
import automate from '../assets/images/event-automate-2026.webp';
import massrobotics from '../assets/images/event-massrobotics-2025.webp';
const studio=[
  {img:evtol,title:'eVTOL Show 2026',city:'Las Vegas',position:'50% 52%'},
  {img:automate,title:'Automate 2026',city:'Chicago',position:'50% 59%'},
  {img:massrobotics,title:'MassRobotics 2025',city:'Boston',position:'58% 49%'}
];

function Main() {
  const [featured,setFeatured]=useState(0);
  const advance=(step:number)=>setFeatured(index=>(index+step+studio.length)%studio.length);
  return (
    <section className="hero studio-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <div className="hero-location"><LocationOnIcon fontSize="small"/> Chattanooga, Tennessee</div>
        <div className="hello-note">Hi, I’m</div>
        <h1 id="hero-title">Medha <span>Patil.</span></h1>
        <h2>Robotics &amp; Autonomy Engineer</h2>
        <p className="hero-intro">Curiosity is my starting point. I bring intelligent software, embedded electronics and mechanical systems together to turn ambitious ideas into working robots.</p>
        <div className="hero-actions">
          <a className="action primary" href="#projects">Explore my work <ArrowDownwardIcon fontSize="small"/></a>
          <a className="action secondary" href="#lab">Play with a robot <SmartToyOutlinedIcon fontSize="small"/></a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/Med-ha" target="_blank" rel="noreferrer"><GitHubIcon fontSize="small"/> GitHub</a>
          <a href="https://www.linkedin.com/in/medha-patil/" target="_blank" rel="noreferrer"><LinkedInIcon fontSize="small"/> LinkedIn</a>
          <a href={process.env.PUBLIC_URL + '/MedhaPatil_Resume.pdf'} download="MedhaPatil_Resume.pdf">Resume <ArrowOutwardIcon fontSize="small"/></a>
        </div>
      </div>
      <div className="studio-collage">
        <div className="orbit orbit-one" aria-hidden="true"><span/></div><div className="orbit orbit-two" aria-hidden="true"><span/></div>
        <div className="hero-portrait">
          <img src={myPhoto} alt="Medha Patil"/>
          <div className="portrait-caption"><span>Robotics Software Engineer</span><strong>EV Bots, Inc.</strong></div>
        </div>
        <div className="studio-note" aria-hidden="true">human behind<br/>the hardware!</div>
        <div className="studio-project">
          <div className="studio-project-image" key={featured}><img src={studio[featured].img} alt={studio[featured].title + ' — ' + studio[featured].city} style={{objectPosition:studio[featured].position}}/></div>
          <div className="studio-project-bar"><span aria-live="polite" className="studio-event-caption">{studio[featured].title}<small>{studio[featured].city}</small></span><div><button type="button" aria-label="Previous event photo" onClick={()=>advance(-1)}><ChevronLeftIcon fontSize="small"/></button><button type="button" aria-label="Next event photo" onClick={()=>advance(1)}><ChevronRightIcon fontSize="small"/></button></div></div>
        </div>
        <div className="orbit-spark" aria-hidden="true">✳</div>
      </div>
      <div className="hero-strip">
        <div><strong>3+ years</strong><span>Robotics &amp; embedded systems</span></div>
        <div><strong>M.S. Robotics &amp; Autonomy</strong><span>Drexel University</span></div>
        <div><strong>Hardware + Software</strong><span>From concept to prototype</span></div>
      </div>
    </section>
  );
}
export default Main;
