import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/Med-ha"
           target="_blank" rel="noreferrer"
           aria-label="GitHub">
          <GitHubIcon />
        </a>
        <a href="https://www.linkedin.com/in/medha-patil/"
           target="_blank" rel="noreferrer"
           aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
