import React, { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const navItems = [['About','summary'],['Lab','lab'],['Work','projects'],['Experience','history'],['Skills','expertise'],['Education','education'],['More','miscellaneous'],['Contact','contact']];

function Navigation() {
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState('');
  const [progress,setProgress] = useState(0);

  useEffect(()=>{
    let frame = 0;
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scroll = Math.max(0, window.scrollY);
      setProgress(height > 0 ? Math.min(100, scroll / height * 100) : 0);
      const header = document.querySelector('.site-header')?.getBoundingClientRect().height || 72;
      const line = header + Math.min(160,window.innerHeight * .25);
      let current = '';
      navItems.forEach(([,id])=>{
        const section = document.getElementById(id);
        if(section && section.getBoundingClientRect().top <= line) current = id;
      });
      if(height>0 && scroll>=height-8) current='contact';
      setActive(current);
    };
    const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);};
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);observer?.disconnect();cancelAnimationFrame(frame);};
  },[]);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#top" onClick={()=>setOpen(false)}><span className="brand-mark">MP</span><span>Medha Patil</span></a>
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="nav-links" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<CloseIcon/>:<MenuIcon/>}</button>
          <div id="nav-links" className={'nav-links'+(open?' is-open':'')} onKeyDown={e=>{if(e.key==='Escape')setOpen(false);}}>
            {navItems.map(([label,id])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
          </div>
        </nav>
        <div className="reading-progress" aria-hidden="true" style={{transform:'scaleX('+progress/100+')'}}/>
      </header>
      {progress>9 && <a className="back-top" href="#top" aria-label="Back to top"><KeyboardArrowUpIcon/></a>}
    </>
  );
}
export default Navigation;
