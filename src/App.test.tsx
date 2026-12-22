import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('shows recent work and filters by category', () => {
  render(<App />);
  expect(screen.getByRole('heading', {name: 'Medha Patil.'})).toBeInTheDocument();
  expect(screen.getByRole('heading', {name: 'Autonomous EV Charging Robot'})).toBeInTheDocument();
  expect(screen.getByRole('heading', {name: 'Electronics for Real-Time Fall Prediction System'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', {name: 'Software', exact: true}));
  expect(screen.queryByRole('heading', {name: 'Autonomous EV Charging Robot'})).not.toBeInTheDocument();
  expect(screen.getByRole('heading', {name: /Perception-Driven Pick-and-Place/})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', {name: 'All projects'}));
  expect(screen.getByRole('heading', {name: 'Autonomous EV Charging Robot'})).toBeInTheDocument();
});

test('opens the new charging robot image gallery', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', {name: 'Enlarge Autonomous EV Charging Robot'}));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(screen.getByRole('img', {name: 'Autonomous EV Charging Robot — image 1'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', {name: 'Close gallery'}));
});

test('shows About before Selected work and the updated EV Bots role', () => {
  render(<App />);
  const about=screen.getByRole('heading',{name:'About me'});
  const work=screen.getByRole('heading',{name:'Selected work'});
  expect(about.compareDocumentPosition(work)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.getByRole('heading',{name:'Robotics Software Engineer'})).toBeInTheDocument();
});

test('searches projects and resets empty results', () => {
  render(<App />);
  const search=screen.getByRole('searchbox',{name:'Search projects'});
  fireEvent.change(search,{target:{value:'Isaac Sim'}});
  expect(screen.getByRole('heading',{name:/Perception-Driven Pick-and-Place/})).toBeInTheDocument();
  expect(screen.queryByRole('heading',{name:'Autonomous EV Charging Robot'})).not.toBeInTheDocument();
  fireEvent.change(search,{target:{value:'does-not-exist'}});
  expect(screen.getByText('No projects match your search.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Reset filters'}));
  expect(screen.getByText('13 of 13 projects')).toBeInTheDocument();
});

test('gallery supports next and previous images', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button',{name:'Enlarge Electronics for Real-Time Fall Prediction System'}));
  expect(screen.getByRole('img',{name:'Electronics for Real-Time Fall Prediction System — image 1'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Next image'}));
  expect(screen.getByRole('img',{name:'Electronics for Real-Time Fall Prediction System — image 2'})).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button',{name:'Previous image'}));
  expect(screen.getByRole('img',{name:'Electronics for Real-Time Fall Prediction System — image 1'})).toBeInTheDocument();
});

test('event carousel shows all three event photos in the requested order',()=>{
 render(<App />);
 expect(screen.getByRole('img',{name:'eVTOL Show 2026 — Las Vegas'})).toBeInTheDocument();
 const next=screen.getByRole('button',{name:'Next event photo'});
 fireEvent.click(next);
 expect(screen.getByRole('img',{name:'Automate 2026 — Chicago'})).toBeInTheDocument();
 fireEvent.click(next);
 expect(screen.getByRole('img',{name:'MassRobotics 2025 — Boston'})).toBeInTheDocument();
 fireEvent.click(next);
 expect(screen.getByRole('img',{name:'eVTOL Show 2026 — Las Vegas'})).toBeInTheDocument();
});
test('navigation lab calculates a route and lets visitors move the goal',()=>{
 render(<App />);
 const lab=screen.getByRole('region',{name:'Make a robot move.'});
 expect(lab).toBeInTheDocument();
 const run=screen.getByRole('button',{name:'Run mission'});
 expect(run).toBeEnabled();
 fireEvent.click(screen.getByRole('button',{name:'Dijkstra'}));
 expect(screen.getByRole('button',{name:'Dijkstra'})).toHaveAttribute('aria-pressed','true');
 fireEvent.click(screen.getByRole('button',{name:'Row 6, column 3'}));
 expect(screen.getByRole('button',{name:'Row 6, column 3, goal'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Edit obstacles'}));
 fireEvent.click(screen.getByRole('button',{name:'Row 7, column 4'}));
 expect(screen.getByRole('button',{name:'Row 7, column 4, obstacle'})).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:'Reset simulator'}));
 expect(screen.getByRole('button',{name:'A*'})).toHaveAttribute('aria-pressed','true');
});
