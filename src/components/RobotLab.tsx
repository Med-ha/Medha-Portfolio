import React,{useEffect,useMemo,useRef,useState} from 'react';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import FlagOutlinedIcon from '@mui/icons-material/FlagOutlined';
import {Link} from '@mui/material';

const COLS=11, ROWS=7, START=1+5*COLS, DEFAULT_GOAL=9+COLS;
const initialWalls=[3,14,25,36,47,51,52,53,31];
type Mode='goal'|'walls';
type Algorithm='astar'|'dijkstra';
export function findRoute(start:number,goal:number,walls:Set<number>,algorithm:Algorithm){
 const dist=new Map<number,number>([[start,0]]), from=new Map<number,number>(), open=new Set<number>([start]), visited=new Set<number>();
 const heuristic=(n:number)=>algorithm==='astar'?Math.abs(n%COLS-goal%COLS)+Math.abs(Math.floor(n/COLS)-Math.floor(goal/COLS)):0;
 while(open.size){
  const current=Array.from(open).sort((a,b)=>(dist.get(a)!+heuristic(a))-(dist.get(b)!+heuristic(b))||heuristic(a)-heuristic(b))[0];
  open.delete(current);visited.add(current);
  if(current===goal){const path=[current];while(path[0]!==start)path.unshift(from.get(path[0])!);return {path,visited};}
  const col=current%COLS,row=Math.floor(current/COLS);
  const neighbors=[col>0?current-1:-1,col<COLS-1?current+1:-1,row>0?current-COLS:-1,row<ROWS-1?current+COLS:-1];
  neighbors.forEach(n=>{
   if(n<0||walls.has(n)||visited.has(n))return;
   const next=dist.get(current)!+1;
   if(next<(dist.get(n)??Infinity)){dist.set(n,next);from.set(n,current);open.add(n);}
  });
 }
 return {path:[] as number[],visited};
}
export default function RobotLab(){
 const [goal,setGoal]=useState(DEFAULT_GOAL),[walls,setWalls]=useState(new Set(initialWalls)),[mode,setMode]=useState<Mode>('goal'),[algorithm,setAlgorithm]=useState<Algorithm>('astar');
 const [step,setStep]=useState(0),[running,setRunning]=useState(false),[showSearch,setShowSearch]=useState(true),[focusCell,setFocusCell]=useState(DEFAULT_GOAL);
 const cells=useRef<(HTMLButtonElement|null)[]>([]);
 const result=useMemo(()=>findRoute(START,goal,walls,algorithm),[goal,walls,algorithm]);
 const pathSet=useMemo(()=>new Set(result.path),[result]);
 const robot=result.path[Math.min(step,result.path.length-1)]??START;
 useEffect(()=>{
   if(!running)return;
   const timer=window.setTimeout(()=>{if(step>=result.path.length-2){setStep(result.path.length-1);setRunning(false);}else setStep(step+1);},180);
   return ()=>window.clearTimeout(timer);
 },[running,step,result]);
 function choose(cell:number){
  if(cell===START)return;
  if(mode==='goal'&&walls.has(cell))return;
  if(mode==='walls'&&cell===goal)return;
  setRunning(false);setStep(0);
  if(mode==='goal')setGoal(cell);
  else setWalls(prev=>{const next=new Set(prev);next.has(cell)?next.delete(cell):next.add(cell);return next;});
 }
 function reset(){setRunning(false);setStep(0);setGoal(DEFAULT_GOAL);setWalls(new Set(initialWalls));setAlgorithm('astar');setMode('goal');setShowSearch(true);}
 const reached=result.path.length>0&&step===result.path.length-1;
 function run(){if(!result.path.length)return;setStep(0);if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){setStep(result.path.length-1);setRunning(false);}else setRunning(true);}
 return <section className="section-shell robot-lab" id="lab" aria-labelledby="lab-title">
   <div className="lab-intro"><div><div className="section-kicker">An interactive experiment</div><h2 id="lab-title">Make a robot <em>move.</em></h2></div><p>Try a small autonomous navigation simulation inspired by my robotics work. Choose a goal, draw obstacles, compare algorithms and watch the robot find its way.</p></div>
   <div className="lab-shell">
     <div className="lab-board">
       <div className="lab-board-top"><span><i/> Navigation simulator</span><span>11 × 7 occupancy grid</span></div>
       <div className="lab-grid" role="group" aria-label="Interactive occupancy grid">
         {Array.from({length:ROWS*COLS},(_,cell)=>{
           const wall=walls.has(cell), isGoal=cell===goal,isStart=cell===START,isRobot=cell===robot;
           const name='Row '+(Math.floor(cell/COLS)+1)+', column '+(cell%COLS+1)+(isStart?', start':'')+(isGoal?', goal':'')+(wall?', obstacle':'');
           return <button key={cell} ref={el=>{cells.current[cell]=el;}} type="button" tabIndex={focusCell===cell?0:-1} aria-label={name}
            className={'lab-cell'+(wall?' obstacle':'')+(isStart?' start':'')+(isGoal?' goal':'')+(pathSet.has(cell)?' route':'')+(showSearch&&result.visited.has(cell)?' explored':'')+(isRobot?' robot-cell':'')}
            onClick={()=>{setFocusCell(cell);choose(cell);}} onFocus={()=>setFocusCell(cell)} onKeyDown={e=>{
              const next=e.key==='ArrowRight'?cell+1:e.key==='ArrowLeft'?cell-1:e.key==='ArrowUp'?cell-COLS:e.key==='ArrowDown'?cell+COLS:null;
              if(next!==null&&next>=0&&next<ROWS*COLS){e.preventDefault();cells.current[next]?.focus();}
            }}>
             {isRobot?<SmartToyOutlinedIcon/>:isGoal?<FlagOutlinedIcon/>:isStart?<span className="start-mark"/>:null}
           </button>;
         })}
       </div>
       <div className="lab-legend"><span><i className="legend-start"/> Start / robot</span><span><i className="legend-goal"/> Goal</span><span><i className="legend-path"/> Route</span><span><i className="legend-explored"/> Explored</span><span><i className="legend-wall"/> Obstacle</span></div>
     </div>
     <div className="lab-control">
       <div className="lab-controls-title"><h3>Mission controls</h3><span>SIMULATION</span></div>
       <label>Map interaction</label><div className="lab-toggle"><button type="button" aria-pressed={mode==='goal'} onClick={()=>setMode('goal')}>Set goal</button><button type="button" aria-pressed={mode==='walls'} onClick={()=>setMode('walls')}>Edit obstacles</button></div>
       <label>Planner</label><div className="lab-toggle"><button type="button" aria-pressed={algorithm==='astar'} onClick={()=>{setRunning(false);setStep(0);setAlgorithm('astar');}}>A*</button><button type="button" aria-pressed={algorithm==='dijkstra'} onClick={()=>{setRunning(false);setStep(0);setAlgorithm('dijkstra');}}>Dijkstra</button></div>
       <label className="lab-check"><input type="checkbox" checked={showSearch} onChange={e=>setShowSearch(e.target.checked)}/> Show explored cells</label>
       <div className="lab-stats"><div><b>{result.path.length?result.path.length-1:'—'}</b><span>Path steps</span></div><div><b>{result.visited.size}</b><span>Cells explored</span></div></div>
       <div className="lab-status" role="status">{!result.path.length?'No reachable path. Remove an obstacle.':running?'Navigating…':reached?'Goal reached!':'Route ready. Run the mission.'}</div>
       <div className="lab-actions"><button type="button" className="action primary" disabled={!result.path.length||running} onClick={run}><PlayArrowRoundedIcon/>{running?'Running':'Run mission'}</button><button type="button" className="action secondary" onClick={reset} aria-label="Reset simulator"><RestartAltRoundedIcon/></button></div>
       <Link className="lab-project-link" href="https://github.com/Med-ha/semantic-indoor-navigation-home-ros2" target="_blank" rel="noreferrer">See my real ROS 2 navigation project ↗</Link>
     </div>
   </div>
 </section>;
}
