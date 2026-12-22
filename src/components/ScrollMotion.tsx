import { useEffect } from 'react';

// Content remains visible without animation support or when reduced motion is preferred.
export default function ScrollMotion() {
  useEffect(()=>{
    if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('has-entered');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:0.08});
    const selector='.lab-shell,.section-heading,.group-heading,.work-card,.summary-section,.career-row,.skill-card,.edu-card,.misc-item,.resume-download-section,.contact_wrapper';
    const observe=()=>{
      document.querySelectorAll(selector+':not(.has-entered)').forEach(el=>{
        if(!el.classList.contains('has-entered'))observer.observe(el);
      });
    };
    observe();
    const mutations=new MutationObserver(observe);
    const projects=document.getElementById('projects');
    if(projects)mutations.observe(projects,{childList:true,subtree:true});
    return ()=>{observer.disconnect();mutations.disconnect();};
  },[]);
  return null;
}
