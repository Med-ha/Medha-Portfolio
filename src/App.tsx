import React from 'react';
import Summary from './components/Summary';
import Education from './components/Education';
import Miscellaneous from './components/Miscellaneous';
import ResumeDownload from './components/ResumeDownload';
import {Main, Timeline, Expertise, Project, Contact, Navigation, Footer} from './components';
import './index.scss';
import ScrollMotion from './components/ScrollMotion';
import RobotLab from './components/RobotLab';
import './creative.scss';

function App() {
  return (
    <div className="main-container dark-mode">
      <a className="skip-link" href="#summary">Skip to content</a>
      <Navigation />
      <ScrollMotion />
      <main>
        <Main />
        <Summary />
        <RobotLab />
        <Project />
        <Timeline />
        <Expertise />
        <Education />
        <Miscellaneous />
        <ResumeDownload />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
