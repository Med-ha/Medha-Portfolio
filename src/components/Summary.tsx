import React from 'react';
function Summary() {
  return (
    <div className="summary-section" id="summary">
      <div className="about-inner">
        <div className="about-label"><h2>About me</h2><p className="handwritten">Always asking:<br/>what if?</p><span className="about-glyph" aria-hidden="true">✳</span></div>
        <p>Hi, I’m Medha, a robotics and autonomy engineer with a Master’s degree from Drexel University and over three years of experience across robotics, embedded systems and electromechanical development. I enjoy bringing mechanical design, electronics and intelligent software together to turn engineering concepts into functional robotic systems.</p>
        <p>At EV Bots, I work on autonomous drone charging, robotic EV charging and vehicle inspection, leading technical development and contributing to actuator control, electronics, sensing, system integration and validation. My background also spans autonomous navigation, perception-driven manipulation, industrial robotics and biomedical electronics. I am especially interested in building reliable robotic systems that solve meaningful real-world problems.</p>
      </div>
    </div>
  );
}

export default Summary;
